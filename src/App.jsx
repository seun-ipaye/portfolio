// src/App.jsx
import { useEffect, useLayoutEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AsciiField from "./components/AsciiField";
import Portfolio from "./components/Portfolio";
import HobbyPage from "./components/HobbyPage";
import OpenSource from "./components/OpenSource";
import CompetitivePage from "./components/CompetitivePage";
import AiPage from "./components/AiPage";
import DiaryPage from "./components/DiaryPage";
import GamingPage from "./components/GamingPage";
import { SHOW_AI, SHOW_DIARY, SHOW_GAMING } from "./data/flags";
import ExperiencePage from "./components/ExperiencePage";
import { design, hiking, mangaPanels } from "./data/hobbies";
import { warmGalleries } from "./data/gallery";
import { paintPage } from "./data/dissolve";
import { useMusic } from "./data/music";

function App() {
  const [calm, setCalm] = useState(() => {
    try {
      return localStorage.getItem("calm") === "1";
    } catch {
      return false;
    }
  });

  const music = useMusic();
  // the diary is a white page: nothing black should sit behind it
  const white = useLocation().pathname.startsWith("/ai/diary");
  // follows the address, so buttons, swipes and the back button all agree
  useLayoutEffect(() => paintPage(white), [white]);

  const toggleCalm = () =>
    setCalm((c) => {
      try {
        localStorage.setItem("calm", c ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !c;
    });

  useEffect(() => {
    warmGalleries(hiking, mangaPanels.map((src) => ({ src })), design);
  }, []);

  return (
    <>
      {white ? null : calm ? (
        <div style={{ position: "fixed", inset: 0, background: "#000" }} />
      ) : (
        <AsciiField />
      )}
      <Routes>
        <Route path="/" element={
            <Portfolio
              calm={calm} onToggleCalm={toggleCalm}
              music={music}
            />
          } />
        <Route path="/design" element={<HobbyPage kind="design" />} />
        <Route path="/manga" element={<HobbyPage kind="manga" />} />
        <Route path="/hiking" element={<HobbyPage kind="hiking" />} />
        <Route path="/experience/:slug" element={<ExperiencePage />} />
        <Route path="/open-source" element={<OpenSource />} />
        <Route path="/competitive-programming" element={<CompetitivePage />} />
        {SHOW_AI && <Route path="/ai" element={<AiPage />} />}
        {SHOW_DIARY && <Route path="/ai/diary" element={<DiaryPage />} />}
        {SHOW_GAMING && <Route path="/gaming" element={<GamingPage />} />}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
