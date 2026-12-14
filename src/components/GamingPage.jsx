// src/components/GamingPage.jsx
// The /gaming page. The words live in src/data/gaming.js.
import { Link } from "react-router-dom";
import { gaming } from "../data/gaming";
import { withMeta } from "../data/gallery";
import clips from "../data/clips.json";
import "./HobbyPage.css";
import "./ExperiencePage.css";
import "./GamingPage.css";

export default function GamingPage() {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <main className="hb">
      <Link to="/" state={{ tab: "hobbies" }} className="hb-back">
        ← hobbies
      </Link>
      <h1>gaming</h1>

      <div className="ex-meta">
        {gaming.links.map(([label, href]) => (
          <a
            key={href}
            className="ex-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </div>

      <p className="ex-summary">{gaming.summary}</p>

      {gaming.sections.map((s) => {
        const image = s.image && withMeta([s.image])[0];
        return (
          <section key={s.heading} className="ex-section">
            <h2 className="hb-section">{s.heading}</h2>
            {s.text?.map((t) => (
              <p key={t} className="ex-text">
                {t}
              </p>
            ))}
            {s.badge && (
              <p className="gm-badge">
                <img src={s.badge.src} width="343" height="307" alt="" />
                <span className="hb-dim">{s.badge.label}</span>
              </p>
            )}
            {image && (
              <figure className="ex-figure">
                <img
                  src={image.thumb || image.src}
                  width={image.w}
                  height={image.h}
                  alt={image.caption || ""}
                  style={{ width: "100%", height: "auto" }}
                />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            )}
          </section>
        );
      })}

      {clips.length > 0 && (
        <section className="ex-section">
          <h2 className="hb-section">my videos</h2>
          <div className="gm-clips">
            {clips.map((c, i) => (
              <a
                key={c.src}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`watch clip ${i + 1} on TikTok`}
              >
                <video
                  src={`${c.src}#t=0.1`}
                  autoPlay={!still}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="ex-section">
        <h2 className="hb-section">twitch</h2>
        {gaming.twitch.map((t) => (
          <p key={t} className="ex-text">
            {t}
          </p>
        ))}
      </section>
    </main>
  );
}
