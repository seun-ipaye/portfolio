// src/components/AiPage.jsx
// A lab notebook at /ai. The words live in src/data/aiNotes.js.
import { Link, useNavigate } from "react-router-dom";
import { experiments, intro, questions, watched } from "../data/aiNotes";
import { SHOW_DIARY } from "../data/flags";
import { dissolve } from "../data/dissolve";
import "./HobbyPage.css";
import "./AiPage.css";

const FIELDS = [
  ["question", "question"],
  ["did", "what I did"],
  ["happened", "what happened"],
  ["confused", "still confused about"],
];

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function AiPage() {
  const navigate = useNavigate();

  const openDiary = (e) => {
    // leave "open in new tab" clicks to the browser
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    dissolve(
      () => navigate("/ai/diary", { state: { fromAi: true } }),
      () => document.querySelector(".dy"),
    );
  };

  return (
    <main className="hb">
      <Link to="/" className="hb-back">
        ← about
      </Link>
      <h1>LLMs and AI</h1>
      {intro.map((p) => (
        <p key={p} className="hb-dim hb-intro ai-intro">
          {p}
        </p>
      ))}

      {SHOW_DIARY && (
        <Link to="/ai/diary" className="ai-diary" onClick={openDiary}>
          open my diary →
        </Link>
      )}

      <section className="ai-section">
        <h2 className="hb-section">questions I'm asking</h2>
        <ol className="ai-questions">
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </section>

      <section className="ai-section">
        {/* <h2 className="hb-section">experiments</h2>
        {experiments.length === 0 && (
          <p className="hb-dim">first one coming soon.</p>
        )} */}
        {experiments.map((e) => (
          <article key={e.title} className="ai-entry">
            <div className="ai-entry-head">
              <h3>{e.title}</h3>
              <span className="hb-dim">{e.date}</span>
            </div>
            <dl>
              {FIELDS.filter(([key]) => e[key]).map(([key, label]) => (
                <div key={key}>
                  <dt className="hb-dim">{label}</dt>
                  <dd>{e[key]}</dd>
                </div>
              ))}
            </dl>
            {e.links?.map((l) => (
              <a key={l.href} className="ai-link" href={l.href} {...external}>
                {l.label} ↗
              </a>
            ))}
          </article>
        ))}
      </section>

      {watched.length > 0 && (
        <section className="ai-section">
          <h2 className="hb-section">watching and reading</h2>
          <ul className="ai-watched">
            {watched.map((w) => (
              <li key={w.href}>
                <a className="ai-link" href={w.href} {...external}>
                  {w.title} ↗
                </a>
                {w.by && <span className="hb-dim">{w.by}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
