// The diary at /ai/diary. The entries live in src/data/diary.js.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { entries } from "../data/diary";
import DiaryDrawing from "./DiaryDrawing";
import "./DiaryPage.css";

// a contents page reads like a book: the first day is page 1
const pages = [...entries].reverse();

// code gets a box, a model's words get a hatched stripe, my words stay plain
function Block({ type, text, turns }) {
  if (type === "code")
    return (
      <figure className="dy-code">
        <figcaption>script</figcaption>
        <pre>{text}</pre>
      </figure>
    );
  if (type === "chat")
    return (
      <div className="dy-chat">
        {turns.map((t, i) => (
          <p key={i} className={t.who === "Me" ? undefined : "dy-model"}>
            <strong>{t.who}:</strong> {t.text}
          </p>
        ))}
      </div>
    );
  return <p>{text}</p>;
}

export default function DiaryPage() {
  const [open, setOpen] = useState(null);
  const navigate = useNavigate();
  const page = useRef(null);
  // true once the page has scrolled as far as it goes, with the motto on top
  const [pinned, setPinned] = useState(false);

  const checkPinned = () => {
    const el = page.current;
    setPinned(el.scrollTop >= el.scrollHeight - el.clientHeight - 2);
  };

  // opening a day brings the reading area to the top of the screen
  useEffect(() => {
    if (open) page.current.scrollTo({ top: page.current.scrollHeight, behavior: "smooth" });
  }, [open]);

  // the phone's status and address bars take their colour from the page, so
  // turn the page itself white while the diary is open
  useLayoutEffect(() => {
    const theme = document.querySelector('meta[name="theme-color"]');
    document.documentElement.classList.add("diary-open");
    theme?.setAttribute("content", "#ffffff");
    return () => {
      document.documentElement.classList.remove("diary-open");
      theme?.setAttribute("content", "#000000");
    };
  }, []);

  // only one day can be open, and the rest step aside while it is
  const shown = open ? pages.filter((e) => e.date === open) : pages;

  // dissolve straight into the AI page (browsers without view transitions just switch)
  const back = () => {
    if (!document.startViewTransition) return navigate("/ai");
    const diary = page.current;
    document.startViewTransition(async () => {
      navigate("/ai");
      // the router renders a moment later: hold the dissolve until the diary is gone
      for (let i = 0; i < 50 && diary.isConnected; i++) {
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    });
  };

  const random = () => {
    const others = entries.filter((e) => e.date !== open);
    const pick =
      others[Math.floor(Math.random() * others.length)] ?? entries[0];
    setOpen(pick?.date);
  };

  return (
    <main className="dy" ref={page} onScroll={checkPinned}>
      <div className="dy-page">
        <h1>My Diary</h1>
        <DiaryDrawing />

        <nav className="dy-menu">
          <button onClick={random}>Random page</button>
          <button onClick={back}>Back</button>
        </nav>
      </div>

      {/* exactly one screen tall, so the page stops with the motto on top */}
      <div className="dy-reader">
        <p className="dy-motto">
          Every experiment that can fail will be written down
        </p>
        <h2 className="dy-contents">Contents</h2>
        <ol className={open ? "dy-entries reading" : "dy-entries"}>
          {shown.map((e) => (
            <li key={e.date}>
              <button
                aria-expanded={open === e.date}
                onClick={() => setOpen(open === e.date ? null : e.date)}
              >
                <span className="dy-title">{e.title}</span>
                <span className="dy-leader" aria-hidden="true" />
                <span>{pages.indexOf(e) + 1}</span>
              </button>
              {open === e.date && (
                <div
                  className={pinned ? "dy-body scrolls" : "dy-body"}
                  tabIndex={0}
                >
                  {e.blocks.map((b, i) => (
                    <Block key={i} {...b} />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
        {!pages.length && <p className="dy-empty">No pages here yet.</p>}
      </div>
    </main>
  );
}
