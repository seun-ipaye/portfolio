// src/components/Portfolio.jsx
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SHOW_AI, SHOW_GAMING } from "../data/flags";
import "./Portfolio.css";

const TABS = ["about", "experience", "projects", "hobbies"];

const professional = [
  {
    role: "Database Developer Co-op (Incoming)",
    company: "Stellantis",
    date: "Jan 2027 – Apr 2027",
  },
  {
    role: "Full Stack Developer (Founder)",
    company: "Sons of Caesar",
    page: "sons-of-caesar",
    date: "Mar 2026 – Present",
  },
  {
    role: "Teaching Assistant",
    company: "University of Windsor",
    href: "https://www.uwindsor.ca",
    details: [
      ["Computer Architecture", "Sep 2026 – Present"],
      ["Data Structures & Algorithms", "Sep 2025 – Dec 2025"],
    ],
  },
  {
    role: "Contact Center Co-op",
    company: "GreenShield",
    page: "greenshield#contact-center",
    date: "May 2026 – Aug 2026",
  },
  {
    role: "Software Developer Co-op",
    company: "GreenShield",
    page: "greenshield",
    date: "Jan 2026 – Apr 2026",
  },
];

const leadership = [
  {
    role: "President",
    company: "ColorStack UWindsor",
    page: "colorstack-uwindsor",
    date: "Aug 2026 – Present",
  },
  {
    role: "Co-Founder & Co-President",
    company: "Black Students in Computer Science",
    page: "bscs",
    date: "Oct 2025 – Present",
  },
];

// name links to the live thing; github is the repo; stack shows on the right.
const projects = [
  {
    name: "Wake Up!",
    text: "anomaly horror game set across one work week. Best Overall in Digital Experiences at Demo Day",
    href: "https://emilylynne77.github.io/wakeup_game-card/",
    github: "https://github.com/seun-ipaye/wakeup",
    stack: "Unity 6, C#, URP",
  },
  {
    name: "RunNow",
    text: "finds running loops in Toronto with the fewest red lights",
    href: "https://run-now-production.up.railway.app",
    github: "https://github.com/seun-ipaye/run-now",
    stack: "Python, FastAPI, SQL Server, NetworkX",
  },
  {
    name: "Frogg",
    text: "Discord bot that posts Canadian internships every 6 hours",
    href: "https://top.gg/bot/1538298422807765002",
    github: "https://github.com/seun-ipaye/frogg",
    stack: "Python, discord.py, SQLite, APScheduler, Railway, GitHub API",
  },
  {
    name: "Envy",
    text: "Discord bot for competitive programmers, ranks users by verified Leetcode and Codeforces stats",
    href: "https://top.gg/bot/1577760959580209322",
    github: "https://github.com/seun-ipaye/envy",
    stack: "TypeScript, discord.js, SQLite, Railway",
  },
  {
    name: "OAMax",
    text: "Chrome extension for randomized LeetCode practice and timed OA simulation",
    href: "https://chromewebstore.google.com/detail/oamax/ihegbmjjphimjplnekfadnphldihopnd",
    github: "https://github.com/seun-ipaye/OAMax",
    stack: "TypeScript, React, Chrome MV3",
  },
  {
    name: "ascii-waves",
    text: "npm library for animated ASCII wave backgrounds",
    href: "https://www.npmjs.com/package/ascii-waves",
    github: "https://github.com/seun-ipaye/ascii-waves",
    stack: "TypeScript, React",
  },
  // {
  //   name: "Spotify Playlist Manager",
  //   text: "organizing and managing playlists",
  //   href: "https://sptfymngr.site/",
  //   github: "https://github.com/seun-ipaye/SpotifyManager",
  //   stack: "JavaScript, Spotify API",
  // },
];

const hobbies = [
  //["design", "Photoshop and visual design", "/design"],
  ["manga", "my favorite panels", "/manga"],
  ["hiking", "photos from my hikes", "/hiking"],
  ...(SHOW_GAMING ? [["gaming", "Marvel Rivals and streaming", "/gaming"]] : []),
];

const links = [
  ["email", "mailto:seuneipaye@gmail.com"],
  ["github", "https://github.com/seun-ipaye"],
  ["linkedin", "https://linkedin.com/in/seunipaye"],
  ["resume", "/media/web_resume.pdf"],
];

function About() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <div className="pf-about">
      <div className="pf-about-text">
        <h1>Seun Samuel-Ipaye</h1>
        <p>I'm a software developer.</p>
        <p>
          I study Computer Science at the University of Windsor, and I build
          software people actually use.
        </p>
        <p>I'm broadly interested in:</p>
        <ul>
          <li>
            {SHOW_AI ? (
              <Link className="pf-inline-link" to="/ai">
                LLMs and AI tools<span className="pf-arrow">→</span>
              </Link>
            ) : (
              "LLMs and AI tools"
            )}
          </li>
          <li>
            <Link className="pf-inline-link" to="/competitive-programming">
              competitive programming<span className="pf-arrow">→</span>
            </Link>
          </li>
          <li>
            <Link className="pf-inline-link" to="/open-source">
              open source contributions<span className="pf-arrow">→</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="pf-photo">
        {photoOk ? (
          <img
            src="/media/me-web.jpg"
            alt="Seun"
            onError={() => setPhotoOk(false)}
          />
        ) : (
          <span>photo</span>
        )}
      </div>
    </div>
  );
}

function ExperienceList({ items }) {
  return (
    <ul className="pf-rows">
      {items.map((e) => {
        const content = (
          <>
            <div className="pf-exp-text">
              <span className="pf-row-main">
                {e.role}{" "}
                <span className="pf-dim">
                  ·{" "}
                  {e.href ? (
                    <a
                      className="pf-company"
                      href={e.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {e.company}
                    </a>
                  ) : (
                    e.company
                  )}
                </span>
                {e.page && <span className="pf-arrow">→</span>}
              </span>
              {e.details?.map(([course, when]) => (
                <span key={course} className="pf-dim pf-detail">
                  <span>{course}</span>
                  <span>{when}</span>
                </span>
              ))}
            </div>
            {e.date && <span className="pf-dim pf-date">{e.date}</span>}
          </>
        );
        return (
          <li key={e.role + e.company}>
            {e.page ? (
              <Link
                className="pf-row-link pf-row-page"
                to={`/experience/${e.page}`}
              >
                {content}
              </Link>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Experience() {
  return (
    <>
      <h2 className="pf-section-title">professional experience</h2>
      <ExperienceList items={professional} />
      <h2 className="pf-section-title pf-section-gap">leadership</h2>
      <ExperienceList items={leadership} />
    </>
  );
}

// A project description that would wrap onto a second line is shown smaller.
function FitText({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const fit = () => {
      el.classList.remove("pf-shrunk");
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
      if (el.getBoundingClientRect().height > lineHeight * 1.5) el.classList.add("pf-shrunk");
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el.parentElement);
    document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [children]);
  return (
    <span ref={ref} className="pf-dim">
      {children}
    </span>
  );
}

function Projects({ items }) {
  const link = (href, label, cls) => (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
  return (
    <ul className="pf-rows">
      {items.map((p) => (
        <li key={p.name} className="pf-project">
          <div className="pf-project-left">
            <span className="pf-row-main">
              {p.href ? link(p.href, p.name, "pf-company") : p.name}
            </span>
            {p.github && (
              <a
                className="pf-gh"
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} on GitHub`}
              >
                <svg
                  viewBox="0 0 16 16"
                  width="1em"
                  height="1em"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
              </a>
            )}
          </div>
          <div className="pf-project-right">
            <FitText>{p.text}</FitText>
            {p.stack && <span className="pf-dim pf-small">{p.stack}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Pairs({ items, underlined }) {
  return (
    <ul className={underlined ? "pf-rows pf-underlined" : "pf-rows"}>
      {items.map(([name, text, href]) => {
        const internal = href?.startsWith("/");
        const inner = (
          <>
            <span className="pf-row-main">
              {name}
              {internal && <span className="pf-arrow">→</span>}
            </span>
            <span className="pf-dim">{text}</span>
          </>
        );
        return (
          <li key={name}>
            {internal ? (
              <Link className="pf-row-link pf-row-page" to={href}>
                {inner}
              </Link>
            ) : href ? (
              <a
                className="pf-row-link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {inner}
              </a>
            ) : (
              <div className="pf-row-link">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Portfolio({ calm, onToggleCalm, music }) {
  const location = useLocation();
  const [tab, setTab] = useState(location.state?.tab || "about");
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return;
    const onKey = (e) => e.key === "Escape" && setPlay(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [play]);

  return (
    <main className={play && !calm ? "pf pf-play" : "pf"}>
      <nav className="pf-tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={t === tab ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
        <button
          className="pf-calm"
          onClick={() => {
            setPlay(false);
            onToggleCalm();
          }}
          aria-label={calm ? "bring the waves back" : "turn off the background"}
          aria-pressed={calm}
          data-tip={calm ? "bring the waves back" : "turn off the background"}
        >
          —
        </button>
        {!calm && (
          <button
            className="pf-wave"
            onClick={() => setPlay((p) => !p)}
            aria-label={play ? "show the page" : "play with the waves"}
            aria-pressed={play}
            data-tip={play ? "show the page (esc)" : "play with the waves"}
          >
            ≈
          </button>
        )}
      </nav>

      <section className="pf-content" key={tab}>
        {tab === "about" && <About />}
        {tab === "experience" && <Experience />}
        {tab === "projects" && <Projects items={projects} />}
        {tab === "hobbies" && <Pairs items={hobbies} />}
      </section>

      <a
        className="pf-credit"
        href="https://www.npmjs.com/package/ascii-waves"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={play ? 0 : -1}
      >
        like it? add it to your website
      </a>

      <footer className="pf-footer">
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
        <button
          className="pf-music"
          onClick={music.toggle}
          aria-label={music.on ? "turn the music off" : "turn the music on"}
          aria-pressed={music.on}
          data-tip={music.on ? "music off" : "music on"}
        >
          {music.loading ? "…" : "♪"}
        </button>
      </footer>
    </main>
  );
}
