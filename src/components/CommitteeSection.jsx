import { useState } from "react";
import { COMMITTEE, COMMITTEE_GROUPS } from "../data/samajData";

export default function CommitteeSection() {
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = COMMITTEE.filter((m) => {
    const groupMatch = group === "All" || m.group === group;
    const textMatch = !q || m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q) || m.phone.includes(q);
    return groupMatch && textMatch;
  });

  return (
    <section id="committee" className="section">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1.25rem", marginBottom: "1.75rem" }}>
          <div>
            <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--indigo)", fontWeight: 700, margin: "0 0 0.4rem" }}>
              Leadership &amp; Governance
            </p>
            <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: 0, fontWeight: 600 }}>
              Managing Committee 2026
            </h2>
          </div>

          <div style={{ position: "relative", width: "100%", maxWidth: "16rem" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }}>
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, role or phone…"
              className="input search-input"
              aria-label="Search committee members"
            />
          </div>
        </div>

        <div className="tab-scroll" style={{ marginBottom: "1.5rem" }}>
          {COMMITTEE_GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              className={`pill-tab ${group === g ? "active-indigo" : ""}`}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>No committee members match “{query}”.</p>
        ) : (
          <div className="grid-3">
            {filtered.map((m) => (
              <div
                key={`${m.role}-${m.name}`}
                className="card card-lift"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", padding: "1rem 1.15rem" }}
              >
                <div style={{ minWidth: 0 }}>
                  <span style={{ display: "inline-block", padding: "0.18rem 0.65rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 600, background: m.badgeBg, color: m.badgeColor }}>
                    {m.role}
                  </span>
                  <h3 style={{ margin: "0.4rem 0 0", fontSize: "0.92rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {m.name}
                  </h3>
                </div>
                <a
                  href={`tel:+91${m.phone}`}
                  className="font-mono"
                  style={{ fontSize: "0.75rem", color: "var(--muted)", textDecoration: "none", flexShrink: 0 }}
                >
                  {m.phone}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
