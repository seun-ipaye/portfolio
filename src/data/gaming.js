// Content for the /gaming page. Text in [brackets] is a placeholder.
// Pictures work like the experience pages: put them in public/media/experience/gaming/,
// run `npm run thumbs`, then add `image: { src, caption }` to a section.

export const gaming = {
  summary:
    "Mostly Marvel Rivals these days: playing ranked, making content and streaming as iblamehavoc.",
  links: [
    ["twitch", "https://www.twitch.tv/iblamehavoc"],
    ["tiktok", "https://www.tiktok.com/@iblamehavoc"],
  ],
  // shown after the clips
  twitch: [
    "I stream on Twitch as iblamehavoc, where I'm now an Affiliate. Streaming taught me to keep talking when nothing is happening, to think out loud while playing, and to keep showing up when only a few people are watching.",
    "I'm also lucky to have really supportive friends who play too. They've been with me through the whole streaming and content creation journey.",
  ],
  sections: [
    {
      heading: "my journey",
      text: [
        "I started playing Marvel Rivals in January 2025 with my friends, and it really stuck with me. It was my first hero shooter.",
      ],
    },
    {
      heading: "ranked",
      text: [
        "I've been grinding ranked ever since, on and off but always coming back to it, usually with friends. These days I mostly play Blade.",
      ],
      badge: { src: "/media/experience/gaming/celestial.png", label: "current peak: Celestial I" },
    },
    {
      heading: "content and streaming",
      text: [
        "I started out posting slideshows on TikTok in early 2025. In 2026 I began streaming and posting seriously, and around June I started making edits and videos.",
      ],
    },
  ],
};
