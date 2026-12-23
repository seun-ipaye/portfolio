// Unfinished pages. `import.meta.env.DEV` is true on `npm run dev` and false in
// the deployed build, so you see them locally and visitors don't.
// The AI page is published.
export const SHOW_AI = true;

// The diary is a preview for now. To publish:  export const SHOW_DIARY = true;
export const SHOW_DIARY = import.meta.env.DEV;

// The gaming page is published.
export const SHOW_GAMING = true;
