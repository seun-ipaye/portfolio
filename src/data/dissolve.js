// Cross-fades from one page to the next. `arrived` says when the new page is on
// screen, because the router renders a moment after navigate() is called.
let busy = false;
let checks = [];

export function dissolve(go, arrived) {
  // one at a time: a second tap during a fade is ignored, not stacked on top
  if (busy) return;
  busy = true;
  // a check left over from the last page would make the bars jump mid-fade
  checks.forEach(clearTimeout);

  let timer;
  const done = () => {
    clearTimeout(timer);
    busy = false;
    document.documentElement.classList.remove("opening-diary");
    paintToAddress();
    checkLater();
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

// for every route change, including the browser's back and forward buttons and
// swipes. During a fade, dissolve() picks the moment instead
export function followRoute() {
  if (busy) return;
  paintToAddress();
  checkLater();
}

// Safari has been seen ignoring a colour change, so look again once the page
// has settled. The colour comes from the address, so it can't end up stale.
function checkLater() {
  checks.forEach(clearTimeout);
  checks = [100, 400, 900].map((ms) => setTimeout(nudgeBars, ms));
}

// The one place that decides the page and browser-bar colour.
export function paintPage(white) {
  document.documentElement.classList.toggle("diary-open", white);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", white ? "#ffffff" : "#000000");
  document.body.style.backgroundColor = white ? "#ffffff" : "#000000";
}

// Change the colour by one shade and back to make Safari read it again.
function nudgeBars() {
  document.body.style.backgroundColor = onDiary() ? "#fefefe" : "#010101";
  setTimeout(paintToAddress, 60);
}
