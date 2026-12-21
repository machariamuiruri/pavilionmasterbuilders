// Decides which homepage popup to show, if any, and remembers the ones already
// seen. The messages are in src/data/popups.js; the box is src/components/Popup.astro.
import { inSeason, keepInSeason } from './seasonal';

const KEY = 'popups-seen';
const FORGET_AFTER = 180 * 24 * 60 * 60 * 1000;
const FULL_DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const YEARLY_DATE = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])( ([01]\d|2[0-3]):[0-5]\d)?$/;

export interface PopupMessage {
  id: string;
  start: string;
  end: string;
  theme?: 'christmas' | 'new-year';
  logo?: boolean;
  image?: string;
  imageAlt?: string;
  title?: string;
  text?: string | string[];
  notice?: { text: string; until: string };
  signOff?: string;
  button?: { label: string; href: string };
}

// Runs at build time, so a mistake stops the build instead of quietly hiding
// the message or showing it on the wrong days.
export function checkPopups(popups: PopupMessage[]): void {
  const ids = new Set<string>();
  for (const { id, start, end, image, imageAlt, title, notice, theme } of popups) {
    const fail = (problem: string): never => {
      throw new Error(`src/data/popups.js, "${id}": ${problem}`);
    };
    if (!/^[a-z0-9-]+$/.test(id ?? '')) fail('id must use only small letters, numbers and hyphens.');
    if (ids.has(id)) fail('this id is used twice. Each message needs its own.');
    ids.add(id);
    const once = FULL_DATE.test(start) && FULL_DATE.test(end);
    const yearly = YEARLY_DATE.test(start) && YEARLY_DATE.test(end);
    if (!once && !yearly) fail(`start and end must both be 'YYYY-MM-DD' or both 'MM-DD' (with a time if you like, 'MM-DD HH:MM'). Got '${start}' and '${end}'.`);
    if (once && start > end) fail('the end date is before the start date.');
    if (image && !imageAlt) fail('imageAlt is missing. Say what the picture shows.');
    if (theme && !['christmas', 'new-year'].includes(theme)) fail(`theme must be 'christmas' or 'new-year', or left out. Got '${theme}'.`);
    if (notice && (!notice.text || !FULL_DATE.test(notice.until))) fail("notice needs text, and until as 'YYYY-MM-DD'.");
    if (!image && !title) fail('it needs a title or an image.');
  }
}

// Today as "YYYY-MM-DD" on the visitor's own calendar.
function dayOf(today: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${today.getFullYear()}-${two(today.getMonth() + 1)}-${two(today.getDate())}`;
}

export function isRunning(start: string, end: string, today = new Date()): boolean {
  if (!FULL_DATE.test(start)) return inSeason(start, end, today);
  return dayOf(today) >= start && dayOf(today) <= end;
}

export const noticeRuns = (until: string, today = new Date()): boolean => dayOf(today) <= until;

/* ---------- Seen messages ---------- */

function readSeen(): Record<string, number> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!saved || typeof saved !== 'object') return {};
    // Old entries go, so a yearly message can show again the next year.
    return Object.fromEntries(
      Object.entries(saved).filter(([, at]) => typeof at === 'number' && Date.now() - at < FORGET_AFTER),
    );
  } catch {
    return {};
  }
}

// False when the browser blocks storage. The box then stays closed, because it
// would come back on every visit.
function markSeen(id: string): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readSeen(), [id]: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

/* ---------- The box ---------- */

function open(box: HTMLDialogElement): void {
  for (const notice of box.querySelectorAll<HTMLElement>('[data-until]')) {
    notice.hidden = !noticeRuns(notice.dataset.until ?? '');
  }
  box.showModal();
}

// True while something else has the visitor's attention: the fireworks message
// (NewYear.astro sets data-fireworks-message), the search panel, an enlarged
// photo, or a form they are filling in.
const busy = () =>
  document.hidden ||
  'fireworksMessage' in document.documentElement.dataset ||
  document.querySelector('.site-search.open, .lightbox.open, input:focus, textarea:focus, select:focus') !== null;

export function setUpPopups(boxes: HTMLDialogElement[]): void {
  for (const box of boxes) {
    box.addEventListener('click', (event) => {
      const target = event.target as Element;
      // The dialog itself is only hit outside the card, on the dark background.
      if (target === box || target.closest('[data-popup-close], a')) box.close();
    });
    // Stops "/" opening the site search behind the box. Escape still closes it.
    box.addEventListener('keydown', (event) => event.stopPropagation());
  }

  const preview = new URLSearchParams(location.search).get('popup');
  if (preview) {
    const box = boxes.find((item) => item.dataset.popup === preview);
    if (box) open(box);
    return;
  }

  // Someone sent straight to a part of the page, such as the quote form, isn't
  // interrupted. They see the message the next time they open the homepage.
  if (location.hash) return;

  // Checked again every few seconds, so a message that starts at a set minute
  // also reaches a page that is already open.
  let waiting = false;
  const tryToShow = (box: HTMLDialogElement, id: string) => {
    if (busy()) {
      window.setTimeout(tryToShow, 1000, box, id);
      return;
    }
    waiting = false;
    if (!boxes.some((other) => other.open) && markSeen(id)) open(box);
  };
  keepInSeason(() => {
    if (waiting) return;
    const box = boxes.find(({ dataset }) => isRunning(dataset.start ?? '', dataset.end ?? ''));
    const id = box?.dataset.popup;
    if (!box || !id || id in readSeen()) return;
    waiting = true;
    // A moment for the page, or the fireworks, to start first.
    window.setTimeout(tryToShow, 900, box, id);
  });
}
