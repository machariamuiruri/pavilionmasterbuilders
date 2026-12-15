// Remembers the visitor's cookie choice and starts or stops Google Analytics to
// match. Used by src/components/CookieNotice.astro.

type Choice = 'accepted' | 'declined';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const KEY = 'cookie-choice';
const ASK_AGAIN_AFTER = 365 * 24 * 60 * 60 * 1000;

// Some privacy settings block storage altogether. The choice then lasts for the
// page, and the next page asks again.
let choiceOnThisPage: Choice | null = null;

function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { choice?: unknown; at?: unknown } | null;
    if (!saved || typeof saved.at !== 'number' || Date.now() - saved.at > ASK_AGAIN_AFTER) return choiceOnThisPage;
    return saved.choice === 'accepted' || saved.choice === 'declined' ? saved.choice : choiceOnThisPage;
  } catch {
    return choiceOnThisPage;
  }
}

function saveChoice(choice: Choice): void {
  choiceOnThisPage = choice;
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Storage is blocked; choiceOnThisPage still holds the answer.
  }
}

/* ---------- Google Analytics ---------- */

const offSwitch = (id: string) => `ga-disable-${id}`;

function startAnalytics(id: string): void {
  (window as unknown as Record<string, unknown>)[offSwitch(id)] = false;
  if (window.gtag) return;

  const queue: unknown[] = (window.dataLayer = window.dataLayer ?? []);
  // Google's tag reads the arguments object itself, so this can't be an arrow
  // function or push an array. main.js sends its click events through it too.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(tag);
}

function stopAnalytics(id: string): void {
  // Google's own off switch, for a page where the tag has already loaded.
  (window as unknown as Record<string, unknown>)[offSwitch(id)] = true;

  // A cookie is only removed by naming the domain it was set on, and that can be
  // the host or any parent of it.
  const names = document.cookie.split('; ').map((cookie) => cookie.split('=')[0] ?? '');
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=${parts.slice(i).join('.')}`)];
  for (const name of names) {
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

/* ---------- The banner ---------- */

export function setUpCookieNotice(notice: HTMLElement): void {
  const id = notice.dataset.measurementId;
  if (!id) return;
  const now = notice.querySelector<HTMLElement>('.cookie-notice-now');
  const root = document.documentElement;
  let openedFrom: HTMLElement | null = null;

  // On narrower screens the banner fills the bottom of the page, so the WhatsApp
  // and music buttons move up to sit above it. global.css reads this value.
  const makeRoom = () => {
    const blocks = !notice.hidden && window.innerWidth < 1100;
    root.style.setProperty('--cookie-notice-space', blocks ? `${notice.offsetHeight + 12}px` : '0px');
  };
  const show = (visible: boolean) => {
    notice.hidden = !visible;
    makeRoom();
  };

  const apply = () => {
    const choice = readChoice();
    if (choice === 'accepted') startAnalytics(id);
    else stopAnalytics(id);
    show(choice === null);
  };

  notice.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-choice]');
    const choice = button?.dataset.choice;
    if (choice !== 'accepted' && choice !== 'declined') return;
    saveChoice(choice);
    apply();
    openedFrom?.focus();
    openedFrom = null;
  });

  document.addEventListener('click', (event) => {
    const opener = (event.target as Element).closest<HTMLElement>('[data-cookie-settings]');
    if (!opener) return;
    openedFrom = opener;
    const choice = readChoice();
    if (now) {
      now.hidden = choice === null;
      now.textContent = `Right now, analytics cookies are ${choice === 'accepted' ? 'on' : 'off'}.`;
    }
    show(true);
    notice.focus();
  });

  // A choice made in one tab applies in the others.
  window.addEventListener('storage', (event) => {
    if (event.key === KEY || event.key === null) apply();
  });
  window.addEventListener('resize', makeRoom);
  apply();
}
