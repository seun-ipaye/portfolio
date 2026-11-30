import meta from "./galleryMeta.json";

// Adds the thumbnail and size that `npm run thumbs` recorded for each photo.
export const withMeta = (items) =>
  items.map((item) => ({ ...item, ...meta[item.src] }));

const PRIORITY_COUNT = 6;

const isWide = (i) => i.w > i.h * 1.05;

// Mixes wide and tall photos so the 3-column grid packs with no gaps: every
// wide photo (2 columns) is paired with one tall photo, alternating sides, and
// those rows are spread evenly between rows of three tall photos. Order within
// each kind is kept. Needs sizes, so call it on withMeta() output.
export function arrange(items) {
  const wide = items.filter(isWide);
  const tall = items.filter((i) => !isWide(i));
  const pairs = Math.min(wide.length, tall.length);
  if (!pairs) return items;

  const triples = Math.floor((tall.length - pairs) / 3);
  const rows = triples + pairs;
  const out = [];
  let t = 0;
  let w = 0;
  let nextPair = 0;
  for (let r = 0; r < rows; r++) {
    if (r === Math.floor((nextPair * rows) / pairs)) {
      const left = w % 2 === 0; // matches the left/right alternation when rendering
      const pair = [wide[w++], tall[t++]];
      out.push(...(left ? pair : pair.reverse()));
      nextPair++;
    } else {
      out.push(tall[t++], tall[t++], tall[t++]);
    }
  }
  return [...out, ...tall.slice(t), ...wide.slice(w)];
}

// Quietly fetch the first few thumbnails so the gallery pages open instantly.
export function warmGalleries(...lists) {
  const run = () =>
    lists.forEach((items) =>
      withMeta(items)
        .slice(0, PRIORITY_COUNT)
        .forEach(({ thumb, src }) => {
          new Image().src = thumb || src;
        }),
    );
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 2000 });
  else setTimeout(run, 1500);
}

export { PRIORITY_COUNT };
