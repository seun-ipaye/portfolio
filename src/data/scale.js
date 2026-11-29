// Scales the whole site with the screen, but gently: on a huge display the
// text is bigger than on a laptop, not proportionally bigger. The nav, footer
// and buttons (--chrome) grow more slowly still, so they stay light.
//
// s is how many "design screens" (1000x720) fit in the window, never below 1,
// so phones and laptops are unchanged.
const BASE_W = 1000;
const BASE_H = 720;
const MAIN_POWER = 0.5; // content grows as s^0.5
const CHROME_POWER = 0.25; // nav/footer grow as s^0.25
const MAX_S = 4;

export function applyScale() {
  const s = Math.min(
    MAX_S,
    Math.max(1, Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H)),
  );
  const root = document.documentElement;
  root.style.fontSize = `${16 * s ** MAIN_POWER}px`;
  // --chrome shrinks the nav/footer relative to the (already scaled) root.
  root.style.setProperty("--chrome", String(s ** (CHROME_POWER - MAIN_POWER)));
}

export function watchScale() {
  applyScale();
  window.addEventListener("resize", applyScale);
}
