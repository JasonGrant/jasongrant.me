// Click-to-play films in company decks (feature 012, research R10, FR-014). The publish step turns
// a slide's film into a button holding its still; a click swaps in a video with sound and
// controls. Nothing plays without a click. Leaving the slide pauses it. If the film can't play,
// the still comes back with a line saying so.

/** `film` is the playing video, so a listener can tell which slide it's on. */
export type FilmListener = (name: string, film: Element) => void;

const ERROR_TEXT = "The film couldn't play.";

export function attachFilms(root: HTMLElement, onFirstPlay?: FilmListener): () => void {
  const played = new Set<string>();

  function onClick(event: MouseEvent) {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest<HTMLButtonElement>("button.deck-film");
    if (!button || !root.contains(button)) return;
    event.preventDefault();

    const src = button.dataset.film;
    if (!src) return;
    const name = button.dataset.filmName ?? "film";
    const still = button.querySelector("img");

    const video = document.createElement("video");
    video.className = "deck-film-video";
    video.src = src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "auto";
    if (still?.getAttribute("src")) video.poster = still.getAttribute("src") ?? "";
    video.setAttribute(
      "aria-label",
      button.getAttribute("aria-label")?.replace(/^Play film: /, "") ?? "Film",
    );
    video.setAttribute("style", button.getAttribute("style") ?? "");

    const restore = () => {
      video.replaceWith(button);
      if (!button.parentElement?.querySelector(".deck-film-error")) {
        const note = document.createElement("p");
        note.className = "deck-film-error";
        note.setAttribute("role", "status");
        note.textContent = ERROR_TEXT;
        button.after(note);
      }
      button.focus();
    };

    video.addEventListener("error", restore, { once: true });
    video.addEventListener("play", () => {
      if (!played.has(name)) {
        played.add(name);
        onFirstPlay?.(name, video);
      }
    });

    button.replaceWith(video);
    video.focus();
    void video.play().catch(() => {
      // Autoplay with sound refused: the controls are there, and the click already counts as
      // the visitor's intent on most browsers. Leave the video ready to play.
    });
  }

  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

/** Pause every film that isn't on the slide being shown. */
export function pauseFilmsOutside(root: HTMLElement): void {
  for (const video of root.querySelectorAll<HTMLVideoElement>("video.deck-film-video")) {
    const slide = video.closest("[aria-roledescription='slide']");
    if (!slide || slide.hasAttribute("hidden")) video.pause();
  }
}
