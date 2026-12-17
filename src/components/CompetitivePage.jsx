// src/components/CompetitivePage.jsx
// LeetCode and Codeforces stats at /competitive-programming.
// Per site: the live value from /api/cp, else the last good value this browser
// saw, else the snapshot in src/data/cp.json (refresh it with `npm run cp`).
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import saved from "../data/cp.json";
import "./HobbyPage.css";
import "./CompetitivePage.css";

const KEY = "cp-stats";

const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};

const pick = (a, b) => ({
  leetcode: a.leetcode ?? b.leetcode ?? null,
  codeforces: a.codeforces ?? b.codeforces ?? null,
});

const WEEKS = 52;
const DAY = 86400;
const SHADES = ["#161616", "#3a3a3a", "#666", "#9a9a9a", "#e8e8e8"];
const shade = (n) => SHADES[n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// A year of squares, one column per week (Sunday first), ending today, with a
// month label above the week each month starts and a date tooltip on hover.
function Heatmap({ calendar = {} }) {
  const [tip, setTip] = useState(null);
  const today = Math.floor(Date.now() / 1000 / DAY) * DAY;
  const weekday = new Date(today * 1000).getUTCDay();
  const start = today - ((WEEKS - 1) * 7 + weekday) * DAY;
  const cell = 11;
  const gap = 3;
  const width = WEEKS * (cell + gap) - gap;
  const height = 7 * (cell + gap) - gap;

  // month labels: the first week column whose Sunday is in a new month
  const labels = [];
  let prev = -1;
  for (let w = 0; w < WEEKS; w++) {
    const m = new Date((start + w * 7 * DAY) * 1000).getUTCMonth();
    if (m !== prev) labels.push({ w, name: MONTHS[m], major: m % 3 === 0 });
    prev = m;
  }
  // drop a label squeezed against the next one at the very start
  if (labels.length > 1 && labels[1].w - labels[0].w < 3) labels.shift();

  const squares = [];
  for (let w = 0; w < WEEKS; w++) {
    for (let d = 0; d < 7; d++) {
      const ts = start + (w * 7 + d) * DAY;
      if (ts > today) continue;
      const n = calendar[ts] ?? 0;
      const x = w * (cell + gap);
      const y = d * (cell + gap);
      const date = new Date(ts * 1000).toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      squares.push(
        <rect
          key={ts}
          x={x}
          y={y}
          width={cell}
          height={cell}
          rx="2"
          fill={shade(n)}
          onMouseEnter={() =>
            setTip({
              left: ((x + cell / 2) / width) * 100,
              top: (y / height) * 100,
              text: `${n} submission${n === 1 ? "" : "s"} · ${date}`,
            })
          }
          onMouseLeave={() => setTip(null)}
        />,
      );
    }
  }

  return (
    <div className="cp-map">
      <div className="cp-months" aria-hidden="true">
        {labels.map(({ w, name, major }) => (
          <span
            key={w}
            className={major ? "major" : ""}
            style={{ left: `${(w / WEEKS) * 100}%` }}
          >
            {name}
          </span>
        ))}
      </div>
      <svg
        className="cp-heatmap"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Submissions over the last year"
      >
        {squares}
      </svg>
      {tip && (
        <div
          className={tip.left > 80 ? "cp-tip cp-tip-end" : "cp-tip"}
          style={{ left: `${tip.left}%`, top: `${tip.top}%` }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

// Ring split by how your solves divide between easy, medium and hard, with the
// total in the middle, next to a progress bar per difficulty.
function LeetCodeCard({ lc }) {
  const parts = [
    ["easy", lc.easy, lc.total?.easy],
    ["medium", lc.medium, lc.total?.medium],
    ["hard", lc.hard, lc.total?.hard],
  ];
  const r = 42;
  const circ = 2 * Math.PI * r;
  const gap = 4; // space between arcs
  let offset = 0;
  return (
    <div className="cp-card">
      <svg className="cp-ring" viewBox="0 0 100 100" role="img" aria-label={`${lc.solved} problems solved`}>
        <circle cx="50" cy="50" r={r} className="cp-ring-track" />
        {parts.map(([key, n]) => {
          if (!n || !lc.solved) return null;
          const len = Math.max((n / lc.solved) * circ - gap, 1);
          const arc = (
            <circle
              key={key}
              cx="50"
              cy="50"
              r={r}
              className={`cp-arc cp-${key}`}
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += (n / lc.solved) * circ;
          return arc;
        })}
        <text x="50" y="50" className="cp-ring-num" textAnchor="middle" dominantBaseline="central">
          {lc.solved}
        </text>
      </svg>
      <ul className="cp-bars">
        {parts.map(([key, n, total]) => (
          <li key={key}>
            <span className={`cp-label cp-text-${key}`}>{key}</span>
            <span className="cp-count">
              {n}
              {total ? <span className="hb-dim"> / {total}</span> : null}
            </span>
            <span className="cp-bar">
              <span
                className={`cp-fill cp-${key}`}
                style={{ width: total ? `${Math.max((n / total) * 100, n ? 2 : 0)}%` : 0 }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Site({ name, href, rating, lines, calendar, empty, children }) {
  const hasActivity = Object.keys(calendar || {}).length > 0;
  return (
    <section className="cp-site">
      <div className="cp-head">
        <a className="cp-name" href={href} target="_blank" rel="noopener noreferrer">
          {name}
          <span className="pf-arrow">↗</span>
        </a>
        <span className="cp-rating">{rating ?? <span className="hb-dim">unrated</span>}</span>
      </div>
      <p className="hb-dim cp-lines">{lines}</p>
      {children}
      <Heatmap calendar={calendar} />
      {!hasActivity && <p className="hb-dim cp-empty">{empty}</p>}
    </section>
  );
}

export default function CompetitivePage() {
  const [stats, setStats] = useState(() => pick(readLocal(), saved));

  useEffect(() => {
    let live = true;
    fetch("/api/cp")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((fresh) => {
        if (!live) return;
        // a failed source comes back null: keep what we already have for it
        const next = pick(fresh, pick(readLocal(), saved));
        setStats(next);
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {}
      })
      .catch(() => {}); // no API (local dev) or offline: keep the saved numbers
    return () => {
      live = false;
    };
  }, []);

  const { leetcode: lc, codeforces: cf } = stats;
  // Codeforces stays hidden until there is something to show: it appears on its
  // own after your first submission or rated contest.
  const cfStarted =
    cf && (cf.solved > 0 || cf.rating != null || Object.keys(cf.calendar || {}).length > 0);

  return (
    <main className="hb">
      <Link to="/" className="hb-back">
        ← about
      </Link>
      <h1>competitive programming</h1>
      <p className="hb-dim hb-intro">where I practice problem solving.</p>

      {lc && (
        <Site
          name="LeetCode"
          href={`https://leetcode.com/u/${lc.username}`}
          rating={lc.rating}
          lines={`${lc.activeDays} active days${lc.rank ? ` · rank ${lc.rank.toLocaleString("en-US")}` : ""}`}
          calendar={lc.calendar}
          empty="no submissions in the last year."
        >
          <LeetCodeCard lc={lc} />
        </Site>
      )}
      {cfStarted && (
        <Site
          name="Codeforces"
          href={`https://codeforces.com/profile/${cf.handle}`}
          rating={cf.rating}
          lines={
            cf.solved
              ? `${cf.solved} solved${cf.rank ? ` · ${cf.rank}` : ""}`
              : "just getting started."
          }
          calendar={cf.calendar}
          empty="no submissions yet."
        />
      )}
      <p className="cp-discord">
        <a
          href="https://discord.gg/asVnrU8epw"
          target="_blank"
          rel="noopener noreferrer"
        >
          Join my competitive programming Discord!
        </a>
      </p>
    </main>
  );
}
