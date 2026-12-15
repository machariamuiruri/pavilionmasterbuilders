// Shared by the seasonal effects (Festive.astro and NewYear.astro): the date
// check and the tune player. Everything here runs in the visitor's browser
// except checkDates, which runs at build time.

export const random = (min: number, max: number) => min + Math.random() * (max - min);

// A mistyped date would otherwise just mean no effect, with nothing to say why.
export function checkDates(component: string, dates: Record<string, string>): void {
  for (const [name, value] of Object.entries(dates)) {
    if (!/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])( ([01]\d|2[0-3]):[0-5]\d)?$/.test(value)) {
      throw new Error(`<${component} />: ${name} must be "MM-DD" or "MM-DD HH:MM", for example "12-01" or "12-31 23:59". Got "${value}".`);
    }
  }
}

// start and end are "MM-DD", both days included, or "MM-DD HH:MM" in 24-hour
// time. They carry no year, so a season comes round every year. A start later
// in the year than the end runs over New Year. The clock is the visitor's own.
export function inSeason(start: string, end: string, today = new Date()): boolean {
  // "12-31 23:59" becomes 12312359, so moments compare as plain numbers. With
  // no time given, a season opens at midnight and closes at the end of the day.
  const moment = (text: string, time: string) => Number(text.replace(/\D/g, '').padEnd(8, time));
  const now =
    (today.getMonth() + 1) * 1e6 + today.getDate() * 1e4 + today.getHours() * 100 + today.getMinutes();
  const from = moment(start, '0000');
  const to = moment(end, '2359');
  return from <= to ? now >= from && now <= to : now >= from || now <= to;
}

// Runs update now, whenever the tab is hidden or shown again, and every few
// seconds, so a page that is already open also switches at the right minute.
export function keepInSeason(update: () => void): void {
  document.addEventListener('visibilitychange', update);
  window.setInterval(update, 5000);
  update();
}

/* ---------- Tunes ----------
   A tune is a list of "note and octave : length in beats", such as "E5:1.5".
   Nothing is downloaded: the browser makes the sound. */

export interface Tune {
  notes: string;
  beat: number; // seconds
}

const SEMITONE: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// "A4" is 440 Hz; every semitone up multiplies by the twelfth root of two.
const frequency = (note: string) =>
  440 * 2 ** (((SEMITONE[note.charAt(0)] ?? 0) + Number(note.slice(1)) * 12 - 57) / 12);

// A struck bell: overtones that are not exact multiples of the note, with
// the higher ones dying away first. [pitch multiple, loudness, seconds]
const OVERTONES: [number, number, number][] = [
  [1, 0.5, 1.3],
  [2, 0.28, 0.9],
  [2.76, 0.16, 0.6],
  [5.4, 0.07, 0.3],
];

// Plays the tune once and returns a function that stops it early.
function playTune(tune: Tune, onEnd: () => void): () => void {
  const audio = new AudioContext();
  void audio.resume();
  const master = audio.createGain();
  master.gain.value = 0.3;
  master.connect(audio.destination);

  let time = audio.currentTime + 0.08;
  let lastNote: OscillatorNode | undefined;
  for (const token of tune.notes.split(' ')) {
    const [note = '', beats = '1'] = token.split(':');
    for (const [multiple, loudness, ring] of OVERTONES) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = frequency(note) * multiple;
      volume.gain.setValueAtTime(0.0001, time);
      volume.gain.exponentialRampToValueAtTime(loudness, time + 0.006);
      volume.gain.exponentialRampToValueAtTime(0.0001, time + ring);
      tone.connect(volume).connect(master);
      tone.start(time);
      tone.stop(time + ring);
      if (multiple === 1) lastNote = tone;
    }
    time += Number(beats) * tune.beat;
  }
  if (lastNote) lastNote.onended = onEnd;

  return () => {
    if (lastNote) lastNote.onended = null;
    // A quick fade, because cutting a ringing note dead makes a click.
    master.gain.setTargetAtTime(0, audio.currentTime, 0.02);
    window.setTimeout(() => void audio.close(), 120);
  };
}

// Wires up a SeasonButton: tap to play, tap again to stop. It only ever plays
// on a tap, never by itself.
export function setUpTuneButton(
  button: HTMLButtonElement,
  tune: Tune,
  { onPlay, onStop }: { onPlay?: () => void; onStop?: () => void } = {},
): void {
  const name = button.dataset.tune ?? 'music';
  let stopMusic: (() => void) | null = null;

  function show(playing: boolean) {
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-label', `${playing ? 'Stop' : 'Play'} ${name}`);
  }
  function stop() {
    if (!stopMusic) return;
    stopMusic();
    stopMusic = null;
    show(false);
    onStop?.();
  }

  button.addEventListener('click', () => {
    if (stopMusic) {
      stop();
    } else {
      stopMusic = playTune(tune, stop);
      show(true);
      onPlay?.();
    }
  });
  // Leaving the page ends the music, even if the browser keeps the page ready
  // for the Back button.
  window.addEventListener('pagehide', stop);
}
