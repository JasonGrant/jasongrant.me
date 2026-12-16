// Films in company decks (feature 012; FR-014–FR-014l, research R10, amended 2026-12-16).
//
// The publish step turns each film into a button holding its still (`button.deck-film`). Here,
// when a film's slide is showing, the button is swapped for a player that starts muted, with
// captions from its WebVTT track. The deck has one sound setting, off on every load: *Sound on*
// over the deck's first film, or the sound button in any film's corner, switches it for every
// film, and that click is the gesture browsers ask for before they play sound. While muted,
// captions show; with sound on they hide, and a captions button brings them back, again for the
// whole deck. Leaving a slide pauses its film; coming back plays it on, unless the visitor paused
// it. Under reduced motion, Save-Data or 2G a film waits for a click. Nothing here is stored.

import { frugal } from "./mediaPreload";

export interface FilmListeners {
  /** A film's first play in this visit; `film` is its video, which names its slide. */
  onFirstPlay?: (name: string, film: Element) => void;
  /** Sound turned on for the first time in this visit, from the film `film`. */
  onSoundOn?: (name: string, film: Element) => void;
}

export interface Films {
  /** The slides showing, top first: the current one on the stage, those half in view stacked.
   *  The first film among them plays; every other film pauses. */
  show: (slideIndexes: number[]) => void;
  destroy: () => void;
}

interface Film {
  name: string;
  slide: number;
  /** The resting state: the still, with a play triangle. */
  button: HTMLButtonElement;
  captionsUrl: string | null;
  player: HTMLDivElement | null;
  video: HTMLVideoElement | null;
  track: HTMLTrackElement | null;
  captionsFailed: boolean;
  /** The visitor paused it: showing its slide again doesn't restart it. */
  userPaused: boolean;
  /** The browser wouldn't start it by itself: it waits for a click. */
  refused: boolean;
  played: boolean;
}

const ERROR_TEXT = "The film couldn't play.";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// Inline icons, 24×24, drawn in the button's colour. Decorative: each button has its own name.
const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${body}</svg>`;
const SPEAKER = '<path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/>';
const ICONS = {
  soundOn: svg(
    `${SPEAKER}<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>`,
  ),
  soundOff: svg(
    `${SPEAKER}<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>`,
  ),
  captions: svg(
    '<rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6.5 11h4M12.5 11h5M6.5 15h7M15.5 15h2"/>',
  ),
  pause: svg('<path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>'),
  play: svg('<path fill="currentColor" d="M8 5v14l11-7z"/>'),
};

/**
 * Chrome lays a cue out at the top of the film, then snaps it to the bottom line, and counts the
 * move as a layout shift (0.006 a cue; slides must stay at 0). A cue placed by percentage is laid
 * out where it ends up, and anchored by its top, so a two-line cue grows down rather than moving
 * up. Two lines fit above the film's bottom edge. Cues whose file sets their line are left alone.
 */
function placeCues(track: TextTrack | null) {
  for (const cue of Array.from(track?.cues ?? [])) {
    if (!(cue instanceof VTTCue) || cue.line !== "auto") continue;
    cue.snapToLines = false;
    cue.line = 82;
    cue.lineAlign = "start";
  }
}

/** Mounts the deck's films. Returns a controller the shell keeps for the deck's life. */
export function createFilms(root: HTMLElement, listeners: FilmListeners = {}): Films {
  // The deck's one sound setting, and the captions choice that goes with it (FR-014a, FR-014c).
  let sound = false;
  let captions = false;
  let soundEverOn = false;

  const films: Film[] = [];
  for (const button of root.querySelectorAll<HTMLButtonElement>("button.deck-film[data-film]")) {
    const holder = button.closest<HTMLElement>("[data-slide-index]");
    films.push({
      name: button.dataset.filmName ?? "film",
      slide: Number(holder?.dataset.slideIndex ?? -1),
      button,
      captionsUrl: button.dataset.filmCaptions ?? null,
      player: null,
      video: null,
      track: null,
      captionsFailed: false,
      userPaused: false,
      refused: false,
      played: false,
    });
  }
  // *Sound on* sits on the deck's first film (FR-014b).
  const first = films[0] ?? null;

  const waits = () => window.matchMedia(REDUCED_MOTION).matches || frugal();
  const playing = (f: Film) => Boolean(f.video && !f.video.paused && !f.video.ended);
  const hasCaptions = (f: Film) => Boolean(f.track && !f.captionsFailed);

  function control(name: string, label: string): HTMLButtonElement {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "deck-film-ctl";
    b.dataset.filmCtl = name;
    b.setAttribute("aria-label", label);
    return b;
  }

  /** Brings every part of a film's player in line with the deck's setting and its own state. */
  function render(f: Film) {
    if (!f.player || !f.video) return;
    const showCaptions = !sound || captions;
    if (f.track?.track) f.track.track.mode = showCaptions ? "showing" : "hidden";

    const q = (ctl: string) =>
      f.player?.querySelector<HTMLButtonElement>(`[data-film-ctl="${ctl}"]`) ?? null;
    const soundButton = q("sound");
    if (soundButton) {
      soundButton.setAttribute("aria-pressed", String(sound));
      soundButton.innerHTML = sound ? ICONS.soundOn : ICONS.soundOff;
    }
    const captionsButton = q("captions");
    if (captionsButton) {
      captionsButton.hidden = !sound || !hasCaptions(f);
      captionsButton.setAttribute("aria-pressed", String(captions));
    }
    const pauseButton = q("play");
    if (pauseButton) {
      const on = playing(f);
      pauseButton.setAttribute("aria-label", on ? "Pause film" : "Play film");
      pauseButton.innerHTML = on ? ICONS.pause : ICONS.play;
    }
    const prompt = q("prompt");
    if (prompt) prompt.hidden = sound;
  }

  const renderAll = () => {
    for (const f of films) render(f);
  };

  /** The film couldn't load: the still comes back, with a line saying so. */
  function fail(f: Film) {
    if (!f.player) return;
    f.player.replaceWith(f.button);
    f.player = null;
    f.video = null;
    f.track = null;
    if (!f.button.parentElement?.querySelector(".deck-film-error")) {
      const note = document.createElement("p");
      note.className = "deck-film-error";
      note.setAttribute("role", "status");
      note.textContent = ERROR_TEXT;
      f.button.after(note);
    }
  }

  /** The browser wouldn't start it by itself: back to the still, which a click plays. */
  function rest(f: Film) {
    if (!f.player) return;
    f.refused = true;
    const hadFocus = f.player.contains(document.activeElement);
    f.player.replaceWith(f.button);
    f.player = null;
    f.video = null;
    f.track = null;
    if (hadFocus) f.button.focus();
  }

  function mount(f: Film) {
    if (f.player) return;
    const player = document.createElement("div");
    player.className = "deck-film-player";
    player.dataset.filmName = f.name;
    player.setAttribute("style", f.button.getAttribute("style") ?? "");
    const description = f.button.getAttribute("aria-label")?.replace(/^Play film: /, "") ?? "";
    player.setAttribute("role", "group");
    player.setAttribute("aria-label", description ? `Film: ${description}` : "Film");

    const video = document.createElement("video");
    video.className = "deck-film-video";
    video.playsInline = true;
    video.defaultMuted = !sound;
    video.muted = !sound;
    video.preload = "auto";
    const still = f.button.querySelector("img")?.getAttribute("src");
    if (still) video.poster = still;
    video.src = f.button.dataset.film ?? "";
    if (f.captionsUrl) {
      // A separate text track, never in the picture (FR-014f). Same origin, so the browser sends
      // the unlock cookie with it.
      const track = document.createElement("track");
      track.kind = "captions";
      track.srclang = "en";
      track.label = "English";
      track.default = true;
      track.src = f.captionsUrl;
      track.addEventListener("error", () => {
        f.captionsFailed = true;
        render(f);
      });
      track.addEventListener("load", () => placeCues(track.track));
      video.append(track);
      f.track = track;
    }
    video.addEventListener("error", () => fail(f), { once: true });
    video.addEventListener("play", () => {
      render(f);
      if (!f.played) {
        f.played = true;
        listeners.onFirstPlay?.(f.name, video);
      }
    });
    video.addEventListener("pause", () => render(f));
    video.addEventListener("ended", () => render(f));

    const controls = document.createElement("div");
    controls.className = "deck-film-controls";
    const captionsButton = control("captions", "Captions");
    captionsButton.innerHTML = ICONS.captions;
    controls.append(control("play", "Pause film"), captionsButton, control("sound", "Sound"));
    player.append(video);
    if (f === first) {
      const prompt = control("prompt", "Sound on");
      prompt.removeAttribute("aria-label"); // named by its visible text
      prompt.className = "deck-film-prompt";
      prompt.innerHTML = `${ICONS.soundOn}<span>Sound on</span>`;
      player.append(prompt);
    }
    player.append(controls);

    f.button.replaceWith(player);
    // The note from an earlier failure goes once the film is tried again.
    player.parentElement?.querySelector(".deck-film-error")?.remove();
    f.player = player;
    f.video = video;
    render(f);
  }

  /** Plays a film, pausing any other. `gesture`: inside the visitor's click. */
  function start(f: Film, gesture: boolean) {
    for (const other of films) if (other !== f && playing(other)) other.video?.pause();
    mount(f);
    const video = f.video;
    if (!video) return;
    video.muted = !sound;
    if (video.ended) video.currentTime = 0;
    render(f);
    video.play().catch((err: unknown) => {
      if ((err as { name?: string })?.name !== "NotAllowedError" || f.video !== video) return;
      if (!video.muted) {
        // Refused with sound (some Safari versions ask again for every film): play muted with
        // captions, and say so by turning the deck's setting off (FR-014i).
        setSound(false);
        video.play().catch(() => {
          if (!gesture) rest(f);
        });
      } else if (!gesture) {
        rest(f);
      }
    });
  }

  function setSound(on: boolean, from?: Film) {
    sound = on;
    // Inside the click: every film already on the page takes the setting at once, the playing
    // one without restarting (FR-014b).
    for (const f of films) if (f.video) f.video.muted = !on;
    renderAll();
    if (on && !soundEverOn && from?.video) {
      soundEverOn = true;
      listeners.onSoundOn?.(from.name, from.video);
    }
  }

  function filmOf(el: Element): Film | undefined {
    const player = el.closest(".deck-film-player");
    const button = el.closest("button.deck-film");
    return films.find((f) => (player && f.player === player) || (button && f.button === button));
  }

  function onClick(event: MouseEvent) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !root.contains(target)) return;
    const f = filmOf(target);
    if (!f) return;
    const ctl = target.closest<HTMLButtonElement>("[data-film-ctl]");
    const fromMouse = event.detail > 0;

    if (!ctl && target.closest("button.deck-film")) {
      // The still: reduced motion, or a film the browser wouldn't start by itself.
      event.preventDefault();
      f.userPaused = false;
      start(f, true);
      if (!fromMouse) f.player?.querySelector<HTMLButtonElement>('[data-film-ctl="play"]')?.focus();
      return;
    }

    const name = ctl?.dataset.filmCtl ?? (target.closest("video") ? "picture" : null);
    if (!name) return;
    event.preventDefault();
    if (name === "prompt") {
      setSound(true, f);
      // The prompt is gone; from the keyboard, focus lands on the film's own sound button.
      if (!fromMouse)
        f.player?.querySelector<HTMLButtonElement>('[data-film-ctl="sound"]')?.focus();
    } else if (name === "sound") {
      setSound(!sound, f);
    } else if (name === "captions") {
      captions = !captions;
      renderAll();
    } else if (name === "play" || name === "picture") {
      if (playing(f)) {
        f.userPaused = true;
        f.video?.pause();
      } else {
        f.userPaused = false;
        start(f, true);
      }
    }
    // As in the bar: a mouse click doesn't leave a focus ring behind (FR-014e).
    if (fromMouse && ctl) ctl.blur();
  }

  root.addEventListener("click", onClick);

  return {
    show(slideIndexes) {
      const target = slideIndexes
        .map((i) => films.find((f) => f.slide === i))
        .find((f): f is Film => Boolean(f));
      for (const f of films) if (f !== target && playing(f)) f.video?.pause();
      if (!target) return;
      if (target.userPaused || target.refused || playing(target)) return;
      // Films start by themselves only when motion and data allow (FR-014h).
      if (waits()) return;
      start(target, false);
    },
    // Puts every still back, so a new controller finds them all.
    destroy() {
      root.removeEventListener("click", onClick);
      for (const f of films) {
        f.video?.pause();
        f.player?.replaceWith(f.button);
        f.player = null;
        f.video = null;
        f.track = null;
      }
    },
  };
}
