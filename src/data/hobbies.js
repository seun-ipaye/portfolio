import files from "./galleryFiles.json";

// Photos: drop JPGs in public/media/<page>/ and run `npm run thumbs`.

export const design = [
  // { src: "/media/design/poster1.jpg", caption: "poster for ..." },
];

// hiking and manga photos list themselves: drop JPGs in public/media/<page>/ and
// run `npm run thumbs`. Captions: add them in the `captions` map below.
const captions = {
  // "/media/hiking/trail.jpg": "Bruce Trail, 2026",
};
const fromFolder = (folder) =>
  (files[folder] || []).map((src) => ({
    src,
    ...(captions[src] && { caption: captions[src] }),
  }));

export const hiking = fromFolder("hiking");

// Manga order, so panels from one series don't sit together. The grid pairs
// wide and tall ones itself; new pictures not listed here go at the end.
const wideOrder = ["IMG_5253", "direct-shoot", "night-view", "goal-roar", "climb-view"];
const tallOrder = [
  "IMG_5283", "IMG_5384", "IMG_4969", "IMG_4975", "IMG_5284", "IMG_5261", "IMG_5393",
  "IMG_5262", "IMG_5267", "IMG_5268", "IMG_5285", "IMG_5272", "IMG_5394", "IMG_5298",
];
const order = [...wideOrder, ...tallOrder];
const rank = (src) => {
  const i = order.indexOf(src.split("/").pop().replace(/\.\w+$/, ""));
  return i < 0 ? order.length : i;
};
export const mangaPanels = [...(files.manga || [])].sort((a, b) => rank(a) - rank(b));

export const manga = [
  // { title: "Berserk", status: "read", favorite: true, note: "why I love it" },
];
