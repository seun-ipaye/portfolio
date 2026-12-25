// Cross-fades from one page to the next. `arrived` says when the new page is on
// screen, because the router renders a moment after navigate() is called.
export function dissolve(go, arrived) {
  if (!document.startViewTransition) return go();
  document.startViewTransition(async () => {
    go();
    for (let i = 0; i < 50 && !arrived(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  });
}
