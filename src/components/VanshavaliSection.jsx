import { useState } from "react";
import { KULAS } from "../data/samajData";

export default function VanshavaliSection() {
  const [consort, setConsort] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedKula, setSelectedKula] = useState(null);

  const q = query.trim().toLowerCase();
  const filtered = KULAS.filter((k) => {
    const matchConsort = consort === "all" || k.consort === consort;
    const hay = `${k.kula} ${k.son} ${k.wife} ${k.region} ${k.branches.join(" ")}`.toLowerCase();
    return matchConsort && (!q || hay.includes(q));
  });

  return (
    <section id="vanshavali" className="section">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1.25rem", marginBottom: "2rem" }}>
          <div style={{ maxWidth: "38rem" }}>
            <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--saffron)", fontWeight: 700, margin: "0 0 0.4rem" }}>
              चित्रगुप्त वंशावली · Sacred Lineage
            </p>
            <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: "0 0 0.5rem", fontWeight: 600 }}>
              The 12 Kayastha Kulas
            </h2>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.95rem" }}>
              Filter by consort or search any kula, branch, or region — click any card to inspect its full lineage details.
            </p>
          </div>

          <div style={{ position: "relative", width: "100%", maxWidth: "16rem" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }}>
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search kula or branch…"
              className="input search-input"
              aria-label="Search Kayastha kulas"
            />
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
          <button type="button" className={`pill-tab ${consort === "all" ? "active-amber" : ""}`} onClick={() => setConsort("all")}>
            All 12 Kulas
          </button>
          <button type="button" className={`pill-tab ${consort === "iravati" ? "active-amber" : ""}`} onClick={() => setConsort("iravati")}>
            Iravati (Bhobhavati) · 8
          </button>
          <button type="button" className={`pill-tab ${consort === "nandani" ? "active-amber" : ""}`} onClick={() => setConsort("nandani")}>
            Nandani (Sudakshina) · 4
          </button>
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>No kula matches “{query}”.</p>
        ) : (
          <div className="grid-3">
            {filtered.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setSelectedKula(k)}
                className="card card-lift"
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  borderLeft: `4px solid ${k.accent}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "0.85rem"
                }}
              >
                <div style={{ width: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--muted)" }}>
                    <span style={{ fontWeight: 600, color: k.consort === "iravati" ? "#b45309" : "var(--vermilion)" }}>
                      {k.consort === "iravati" ? "Iravati (Bhobhavati)" : "Nandani (Sudakshina)"}
                    </span>
                    <span>{k.region}</span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: "1.25rem", margin: "0.3rem 0 0.2rem", fontWeight: 600, color: "var(--fg)" }}>
                    {k.kula}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--muted)" }}>
                    Son: {k.son} · Consort: {k.wife}
                  </p>
                </div>

                <div style={{ paddingTop: "0.75rem", borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: "0.35rem", width: "100%" }}>
                  {k.branches.slice(0, 3).map((b) => (
                    <span key={b} style={{ padding: "0.2rem 0.6rem", borderRadius: "9999px", fontSize: "0.72rem", background: "rgba(245, 158, 11, 0.12)", color: "var(--fg)" }}>
                      {b}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedKula && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setSelectedKula(null)}>
          <div className="modal-panel fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <p style={{ margin: "0 0 0.2rem", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "var(--saffron)" }}>
                  Chitragupta Vanshavali · {selectedKula.region}
                </p>
                <h3 className="font-serif" style={{ margin: 0, fontSize: "1.6rem", fontWeight: 600 }}>{selectedKula.kula}</h3>
              </div>
              <button type="button" onClick={() => setSelectedKula(null)} aria-label="Close" style={{ padding: "0.35rem 0.6rem", borderRadius: "9999px", border: "1px solid var(--border)", background: "var(--bg)", cursor: "pointer" }}>
                ✕
              </button>
            </div>

            <div className="grid-2" style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(245, 158, 11, 0.25)", borderRadius: "1rem", padding: "1rem", marginBottom: "1rem" }}>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Mother Consort</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                  {selectedKula.consort === "iravati" ? "Iravati (Bhobhavati)" : "Nandani (Sudakshina)"}
                </div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Ancestor Son</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 600 }}>{selectedKula.son}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Consort</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{selectedKula.wife}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Traditional Region</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{selectedKula.region}</div>
              </div>
            </div>

            <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", fontWeight: 700, marginBottom: "0.5rem" }}>
              Sub-branches &amp; Lineages
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {selectedKula.branches.map((b) => (
                <span key={b} style={{ padding: "0.3rem 0.75rem", borderRadius: "9999px", fontSize: "0.78rem", fontWeight: 600, background: "rgba(185, 28, 28, 0.1)", color: "var(--vermilion)" }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
