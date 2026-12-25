// Cross-fades from one page to the next. `arrived` says when the new page is on
// screen, because the router renders a moment after navigate() is called.
let busy = false;

export function dissolve(go, arrived) {
  // one at a time: a second tap during a fade is ignored, not stacked on top
  if (busy) return;
  busy = true;

  let timer;
  const done = () => {
    clearTimeout(timer);
    busy = false;
    document.documentElement.classList.remove("opening-diary");
    paintToAddress();
    // more than once: Safari has been seen ignoring the first change
    nudgeBars();
    setTimeout(nudgeBars, 300);
    setTimeout(nudgeBars, 800);
  };
  // never stay locked, even if the browser drops the transition
  timer = setTimeout(done, 1500);

  if (!document.startViewTransition) {
    go();
    setTimeout(done, 100);
    return;
  }
  // read before go(): going back through history changes the address later
  const opening = !onDiary();
  const transition = document.startViewTransition(async () => {
    go();
    document.documentElement.classList.toggle("opening-diary", opening);
    for (let i = 0; i < 50 && !arrived(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  });
  // the screen is frozen until now, so changing the bars any sooner would give
  // them a head start on the fade
  transition.ready.then(paintToAddress, () => {});
  transition.finished.then(done, done);
}

const onDiary = () => location.pathname.startsWith("/ai/diary");
const paintToAddress = () => paintPage(onDiary());

// for route changes: during a fade, dissolve() picks the moment instead
export function followRoute() {
  if (!busy) paintToAddress();
}

// The one place that decides the page and browser-bar colour.
export function paintPage(white) {
  document.documentElement.classList.toggle("diary-open", white);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", white ? "#ffffff" : "#000000");
  document.body.style.backgroundColor = white ? "#ffffff" : "#000000";
}

// Safari can miss a colour change made during a fade, so once it is over,
// change the colour by one shade and back to make it look again.
function nudgeBars() {
  const white = document.documentElement.classList.contains("diary-open");
  document.body.style.backgroundColor = white ? "#fefefe" : "#010101";
  setTimeout(() => paintPage(document.documentElement.classList.contains("diary-open")), 60);
}
