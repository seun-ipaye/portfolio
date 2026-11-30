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

export const mangaPanels = (files.manga || []);

export const manga = [
  // { title: "Berserk", status: "read", favorite: true, note: "why I love it" },
];
