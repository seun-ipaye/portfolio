// Content for the /ai page. Empty lists don't show, so fill things in as you go.

// Two short paragraphs: the general interest first, then what it turned into.
export const intro = [
  "I'm interested in LLMs, AI and machine learning. How a model can learn to write, reason and hold a conversation just by looking at a ton of examples.",
  "I got curious about whether an AI can change its own personality. This is where I write down my questions, what I try, and what breaks.",
];

export const questions = [
  "If a model's personality lives in its weights, how much training data does it take to change it?",
  "Can a model retrain itself without drifting into nonsense?",
  "How do you make a topic-specific model extremely small without removing crucial neurons?",
  "Can I run an LLM I understand end to end in the browser?",
];

// Newest first. Copy the shape below.
export const experiments = [
  // {
  //   title: "Teaching a small model slang",
  //   date: "Jan 2027",
  //   question: "How many examples does it take to change how it talks?",
  //   did: "LoRA fine-tuned Qwen 2.5 1.5B on 50, 200 and 500 examples.",
  //   happened: "What you measured.",
  //   confused: "What you still don't understand.",
  //   links: [{ label: "code", href: "https://github.com/seun-ipaye/..." }],
  // },
];

// Only things you've actually watched or read.
export const watched = [
  {
    title: "Neural Networks",
    by: "3Blue1Brown",
    href: "https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&si=RUVHDK2q0I5G3R28",
  },
  {
    title: "Neural Networks: Zero to Hero",
    by: "Andrej Karpathy",
    href: "https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ&si=CHtVb8ic4uFCKbbs",
  },
  {
    title:
      "Stanford CS224N: Natural Language Processing with Deep Learning | 2023",
    by: "Stanford Online",
    href: "https://youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4&si=3sYjvojFhjCTS8gb",
  },
  {
    title: "Understanding Deep Learning",
    by: "Simon Prince",
    href: "https://udlbook.github.io/udlbook/",
  },
];
