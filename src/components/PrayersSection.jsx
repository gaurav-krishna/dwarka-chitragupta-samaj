import { useEffect, useState } from "react";
import { PRAYERS } from "../data/samajData";

export default function PrayersSection({ onToast }) {
  const [activeKey, setActiveKey] = useState("mantra");
  const [chanting, setChanting] = useState(false);
  const [verseIdx, setVerseIdx] = useState(-1);

  const current = PRAYERS[activeKey];

  useEffect(() => {
    if (!chanting) return;
    const timer = setInterval(() => {
      setVerseIdx((prev) => (prev + 1) % current.verses.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [chanting, current.verses.length]);

  const handleTabChange = (key) => {
    setChanting(false);
    setVerseIdx(-1);
    setActiveKey(key);
  };

  const toggleChant = () => {
    if (chanting) {
      setChanting(false);
      setVerseIdx(-1);
    } else {
      setVerseIdx(0);
      setChanting(true);
    }
  };

  const copyText = async () => {
    const text = `${current.title}\n\n${current.verses.join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      onToast(`Copied ${current.title}`);
    } catch {
      onToast("Ready to copy from screen");
    }
  };

  return (
    <section id="prayers" className="section band-warm">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1.25rem", marginBottom: "2rem" }}>
          <div>
            <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--vermilion)", fontWeight: 700, margin: "0 0 0.4rem" }}>
              Sacred Texts
            </p>
            <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: 0, fontWeight: 600 }}>
              Stuti, Vandana &amp; Aarti
            </h2>
          </div>

          <div className="tab-scroll" role="tablist" aria-label="Select sacred text">
            {Object.values(PRAYERS).map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={activeKey === p.id}
                className={`pill-tab ${activeKey === p.id ? "active-red" : ""}`}
                onClick={() => handleTabChange(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-lg fade-in" key={activeKey}>
          <div style={{ paddingBottom: "1rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
            <div>
              <h3 className="font-serif" style={{ fontSize: "1.6rem", margin: 0, fontWeight: 600 }}>{current.title}</h3>
              <span className="font-mono" style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{current.subtitle}</span>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={toggleChant}
                className="pill-tab"
                style={{ background: "rgba(245, 158, 11, 0.16)", borderColor: "rgba(245, 158, 11, 0.4)", color: "#92400e" }}
              >
                {chanting ? "Pause Guided Reading" : "Guided Verse Highlight"}
              </button>
              <button type="button" onClick={copyText} className="pill-tab">
                Copy Text
              </button>
            </div>
          </div>

          <div className={current.verses.length > 3 ? "grid-2" : ""} style={{ display: "grid", gap: "1rem" }}>
            {current.verses.map((v, i) => (
              <div
                key={i}
                style={{
                  padding: "1rem 1.15rem",
                  borderRadius: "1rem",
                  border: i === verseIdx ? "1.5px solid var(--marigold)" : "1px solid var(--border)",
                  background: i === verseIdx ? "rgba(245, 158, 11, 0.1)" : "var(--bg)",
                  transition: "all 0.25s ease"
                }}
              >
                <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--vermilion)", marginBottom: "0.3rem" }}>
                  Verse {i + 1}
                </div>
                <p className="font-serif" style={{ margin: 0, fontSize: "1.08rem", lineHeight: 1.7, whiteSpace: "pre-line" }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
