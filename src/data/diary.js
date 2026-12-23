// The diary at /ai/diary. To add an entry, make a file in src/data/diary/ named
// "YYYY-MM-DD topic.txt" and paste your notes in. The first line is its heading.
// Put ``` on its own line before and after any code. Nothing else is changed.
// A paragraph starting "Me:" or "[model]:" is a conversation. Inside one, each
// "Name:" line starts a new turn and other lines carry on the current turn.
const STARTS_CHAT = /^(Me|\[[^\]]+\]):\s/;
const STARTS_TURN = /^(\[[^\]]+\]|[A-Za-z][\w.-]*):\s+(.*)$/;

function splitChats(body) {
  const blocks = [];
  for (const para of body.split(/\n\s*\n/)) {
    const type = STARTS_CHAT.test(para) ? "chat" : "text";
    if (blocks.at(-1)?.type !== type) blocks.push(type === "chat" ? { type, turns: [] } : { type, text: "" });
    const block = blocks.at(-1);
    if (type === "text") {
      block.text += (block.text ? "\n\n" : "") + para;
      continue;
    }
    for (const line of para.split("\n")) {
      const turn = line.match(STARTS_TURN);
      if (turn) block.turns.push({ who: turn[1], text: turn[2] });
      else block.turns.at(-1).text += `\n${line}`;
    }
  }
  return blocks;
}

const files = import.meta.glob("./diary/*.txt", { query: "?raw", import: "default", eager: true });

export const entries = Object.entries(files)
  .map(([path, text]) => {
    const [, date, topic = "notes"] = path.match(/(\d{4}-\d{2}-\d{2})\s*(.*)\.txt$/);
    const [title, ...rest] = text.trim().split("\n");
    // odd-numbered parts sit between ``` fences, so they are code
    const parts = rest.join("\n").split(/^```.*$/m);
    const blocks = parts.flatMap((p, i) => {
      const body = p.replace(/^\n+|\n+$/g, "");
      if (!body) return [];
      return i % 2 === 1 ? [{ type: "code", text: body }] : splitChats(body);
    });
    return { date, topic, title, blocks };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export const topics = [...new Set(entries.map((e) => e.topic))];
