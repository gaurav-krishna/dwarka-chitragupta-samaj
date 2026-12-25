import { useState } from "react";
import { HERITAGE, QUIZ } from "../data/samajData";

export default function HeritageSection({ onToast }) {
  const [activeId, setActiveId] = useState(HERITAGE[0].id);
  const [quizIdx, setQuizIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);

  const current = HERITAGE.find((h) => h.id === activeId);

  const handleAnswer = (optIdx) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const correct = QUIZ[quizIdx].ans === optIdx;
    if (correct) {
      setScore((s) => s + 1);
      onToast("Correct!");
    }
    setTimeout(() => {
      setQuizIdx((i) => i + 1);
      setPicked(null);
    }, 950);
  };

  const restartQuiz = () => {
    setQuizIdx(0);
    setScore(0);
    setPicked(null);
  };

  return (
    <section id="heritage" className="section band-teal">
      <div className="container">
        <div style={{ maxWidth: "40rem", marginBottom: "2.25rem" }}>
          <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--peacock)", fontWeight: 700, margin: "0 0 0.4rem" }}>
            Kayastha Legacy · Historical Archives
          </p>
          <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: "0 0 0.5rem", fontWeight: 600 }}>
            Historical Chronicles &amp; Heritage Quiz
          </h2>
          <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.95rem" }}>
            Explore seven historical profiles of Kayastha sub-communities and test your knowledge with a quick interactive quiz below.
          </p>
        </div>

        <div className="split-4-8">
          <div className="tab-scroll tab-scroll-vertical" role="tablist" aria-label="Kayastha heritage profiles">
            {HERITAGE.map((h) => {
              const isActive = h.id === activeId;
              return (
                <button
                  key={h.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(h.id)}
                  className="card"
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    flexShrink: 0,
                    borderColor: isActive ? "var(--peacock)" : "var(--border)",
                    background: isActive ? "var(--card)" : "transparent",
                    padding: "0.85rem 1rem"
                  }}
                >
                  <div className="font-mono" style={{ fontSize: "0.72rem", textTransform: "uppercase", color: isActive ? "var(--peacock)" : "var(--muted)", fontWeight: isActive ? 700 : 500 }}>
                    {h.label}
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "0.15rem", whiteSpace: "nowrap" }}>
                    {h.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="card-lg fade-in" key={current.id}>
            <div style={{ paddingBottom: "1rem", marginBottom: "1.25rem", borderBottom: "1px solid var(--border)" }}>
              <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 700, background: current.badgeBg, color: current.badgeColor }}>
                {current.label} · Heritage Archive
              </span>
              <h3 className="font-serif" style={{ fontSize: "1.7rem", margin: "0.55rem 0 0.2rem", fontWeight: 600 }}>{current.title}</h3>
              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>{current.subtitle}</p>
            </div>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              {current.points.map((pt, idx) => (
                <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem", color: "var(--muted)", fontSize: "0.95rem" }}>
                  <span
                    className="font-mono"
                    style={{
                      width: "1.5rem",
                      height: "1.5rem",
                      borderRadius: "9999px",
                      background: "rgba(15, 118, 110, 0.14)",
                      color: "var(--peacock)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "0.15rem"
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Heritage Quiz */}
        <div className="card-lg" style={{ marginTop: "2.5rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", paddingBottom: "1rem", borderBottom: "1px solid var(--border)" }}>
            <div>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--peacock)" }}>
                Interactive Heritage Quiz
              </span>
              <h3 className="font-serif" style={{ margin: "0.15rem 0 0", fontSize: "1.45rem", fontWeight: 600 }}>
                How well do you know Kayastha Heritage?
              </h3>
            </div>
            <div className="font-mono" style={{ fontSize: "0.78rem", padding: "0.35rem 0.85rem", borderRadius: "9999px", background: "rgba(15, 118, 110, 0.12)", color: "var(--peacock)", fontWeight: 700 }}>
              Score: {score} / {QUIZ.length}
            </div>
          </div>

          <div style={{ paddingTop: "1.25rem" }}>
            {quizIdx >= QUIZ.length ? (
              <div style={{ textAlign: "center", padding: "1rem 0" }} className="fade-in">
                <div className="font-serif" style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--peacock)" }}>
                  Quiz Complete · {score} / {QUIZ.length}
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.875rem", margin: "0.4rem 0 1rem" }}>
                  Thank you for exploring our Kayastha heritage chronicles!
                </p>
                <button type="button" onClick={restartQuiz} className="pill-tab" style={{ background: "var(--peacock)", borderColor: "var(--peacock)", color: "#fff", padding: "0.5rem 1.25rem" }}>
                  Play Again
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ fontSize: "1rem", fontWeight: 500 }}>
                  <span className="font-mono" style={{ fontSize: "0.78rem", color: "var(--peacock)", marginRight: "0.5rem" }}>Q{quizIdx + 1}.</span>
                  {QUIZ[quizIdx].q}
                </div>
                <div className="grid-3">
                  {QUIZ[quizIdx].opts.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = QUIZ[quizIdx].ans === idx;
                    let border = "var(--border)";
                    let bg = "var(--bg)";
                    if (picked !== null) {
                      if (isCorrect) {
                        border = "var(--emerald)";
                        bg = "rgba(4, 120, 87, 0.12)";
                      } else if (isPicked) {
                        border = "var(--vermilion)";
                        bg = "rgba(185, 28, 28, 0.12)";
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(idx)}
                        style={{
                          padding: "0.7rem 1rem",
                          borderRadius: "0.75rem",
                          border: `1.5px solid ${border}`,
                          background: bg,
                          textAlign: "left",
                          fontSize: "0.875rem",
                          fontWeight: 500,
                          cursor: "pointer"
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
