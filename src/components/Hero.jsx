import { useState } from "react";
import { SAMAJ_INFO } from "../data/samajData";

export default function Hero({ onOpenRsvp, onToast }) {
  const [diyaLit, setDiyaLit] = useState(true);
  const [diyaCount, setDiyaCount] = useState(108);

  const toggleDiya = () => {
    const next = !diyaLit;
    setDiyaLit(next);
    if (next) {
      setDiyaCount((c) => c + 1);
      onToast("Diya lit! Jai Shri Chitragupta Maharaj");
    }
  };

  return (
    <section id="top" className="section hero-bg">
      <div className="container">
        <div className="hero-grid">
          <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                alignSelf: "flex-start",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--vermilion)",
                background: "rgba(245, 158, 11, 0.16)",
                padding: "0.4rem 0.9rem",
                borderRadius: "9999px"
              }}
            >
              <span>Dwarka’s Kayastha Community</span>
              <span>·</span>
              <span>New Delhi</span>
            </div>

            <h1 className="font-serif" style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", lineHeight: 1.08, margin: 0, fontWeight: 600 }}>
              {SAMAJ_INFO.title}
            </h1>

            <p style={{ fontSize: "1.05rem", color: "var(--muted)", maxWidth: "36rem", margin: 0 }}>
              Celebrating the <strong style={{ color: "var(--fg)" }}>{SAMAJ_INFO.mahotsavTitle}</strong> — bringing Kayastha families across Dwarka and Delhi together in devotion to <em>Dharma, Karma, Satya</em>, and the sacred legacy of the pen.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.25rem" }}>
              <button type="button" className="btn-primary" onClick={onOpenRsvp}>
                <span>RSVP for Puja Mahotsav</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </button>
              <a href="#prayers" className="btn-outline">Perform Digital Aarti</a>
              <a href="#enrol" className="btn-outline" style={{ borderColor: "rgba(15, 118, 110, 0.35)", color: "var(--peacock)" }}>
                Enrol Family
              </a>
            </div>
          </div>

          {/* Front-page Bhagwan Shri Chitragupta Maharaj Portrait + Interactive Diya */}
          <div style={{ display: "flex", justifyContent: "center" }} className="fade-in">
            <div className="card" style={{ width: "100%", maxWidth: "23rem", position: "relative", overflow: "hidden", boxShadow: "0 14px 30px rgba(31, 26, 23, 0.08)" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "5px", background: "linear-gradient(90deg, var(--marigold), var(--vermilion), var(--peacock))" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--muted)", paddingTop: "0.25rem" }}>
                <span style={{ fontWeight: 700, color: "var(--vermilion)" }}>24th Mahotsav</span>
                <span className="font-mono">Regn. {SAMAJ_INFO.regnNo}</span>
              </div>

              <div style={{ margin: "0.9rem 0", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "3 / 4", borderRadius: "1rem", overflow: "hidden", border: "1px solid rgba(245, 158, 11, 0.35)" }}>
                  <img
                    src="/bhagwan-chitragupta.jpg"
                    alt="Bhagwan Shri Chitragupta Maharaj seated on a golden throne with kalam and Karma Lekha Jokha ledger"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      pointerEvents: "none",
                      background: "linear-gradient(to top, rgba(245, 158, 11, 0.2), transparent 45%)",
                      opacity: diyaLit ? 1 : 0,
                      transition: "opacity 0.4s"
                    }}
                  />
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                  <button
                    type="button"
                    onClick={toggleDiya}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      padding: "0.4rem 0.9rem",
                      borderRadius: "9999px",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      background: "rgba(245, 158, 11, 0.16)",
                      color: "#92400e",
                      border: "1px solid rgba(245, 158, 11, 0.35)",
                      cursor: "pointer"
                    }}
                  >
                    <span className={diyaLit ? "diya-flame" : ""} style={{ opacity: diyaLit ? 1 : 0.35 }}>🪔</span>
                    <span>{diyaLit ? "Diya Lit" : "Light Diya"}</span>
                  </button>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    <strong className="font-mono" style={{ color: "var(--fg)" }}>{diyaCount}</strong> offerings
                  </span>
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.75rem", fontSize: "0.75rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>Mahotsav Date</span>
                  <span style={{ fontWeight: 600 }}>{SAMAJ_INFO.mahotsavDate}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>Office</span>
                  <span style={{ fontWeight: 500 }}>Sec 12, Pkt 6, Dwarka</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Colourful Highlights Strip */}
        <div className="stats-grid">
          <div className="card" style={{ background: "rgba(245, 158, 11, 0.1)", borderColor: "rgba(245, 158, 11, 0.25)" }}>
            <div className="font-serif" style={{ fontSize: "1.6rem", fontWeight: 600, color: "#b45309" }}>24th Year</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Sri Chitragupt Puja Mahotsav</div>
          </div>
          <div className="card" style={{ background: "rgba(185, 28, 28, 0.08)", borderColor: "rgba(185, 28, 28, 0.2)" }}>
            <div className="font-serif" style={{ fontSize: "1.6rem", fontWeight: 600, color: "var(--vermilion)" }}>Est. 2003</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Regn. {SAMAJ_INFO.regnNo} · {SAMAJ_INFO.panNo}</div>
          </div>
          <div className="card" style={{ background: "rgba(15, 118, 110, 0.09)", borderColor: "rgba(15, 118, 110, 0.22)" }}>
            <div className="font-serif" style={{ fontSize: "1.6rem", fontWeight: 600, color: "var(--peacock)" }}>12 Kulas</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Interactive Vanshavali Explorer</div>
          </div>
          <div className="card" style={{ background: "rgba(55, 48, 163, 0.08)", borderColor: "rgba(55, 48, 163, 0.2)" }}>
            <div className="font-serif" style={{ fontSize: "1.6rem", fontWeight: 600, color: "var(--indigo)" }}>26 Leaders</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Managing Committee 2026</div>
          </div>
        </div>
      </div>
    </section>
  );
}
