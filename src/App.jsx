import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PrayersSection from "./components/PrayersSection";
import VanshavaliSection from "./components/VanshavaliSection";
import HeritageSection from "./components/HeritageSection";
import CommitteeSection from "./components/CommitteeSection";
import EnrolmentSection from "./components/EnrolmentSection";
import MemberSearch from "./components/MemberSearch";
import NoticePopup from "./components/NoticePopup";
import { SAMAJ_INFO } from "./data/samajData";

export default function App() {
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToast(""), 3200);
  };

  return (
    <>
      <NoticePopup />
      <Navbar />
      <main>
        <Hero onToast={showToast} />
        <PrayersSection onToast={showToast} />
        <VanshavaliSection />
        <HeritageSection onToast={showToast} />
        <CommitteeSection />
        <MemberSearch />
        <EnrolmentSection onToast={showToast} />
      </main>

      <footer style={{ background: "var(--card)", padding: "2.25rem 0" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", fontSize: "0.78rem", color: "var(--muted)" }}>
          <div>
            <span className="font-serif" style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)" }}>
              {SAMAJ_INFO.title}
            </span>
            <span style={{ margin: "0 0.5rem" }}>·</span>
            <span>Regn. No. {SAMAJ_INFO.regnNo} · Dwarka, New Delhi</span>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href={`mailto:${SAMAJ_INFO.email}`} style={{ color: "inherit", textDecoration: "none" }}>{SAMAJ_INFO.email}</a>
            <a href="#top" style={{ color: "inherit", textDecoration: "none" }}>Back to top ↑</a>
          </div>
        </div>
      </footer>

      {toast && <div className="toast fade-in">{toast}</div>}
    </>
  );
}
