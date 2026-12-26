import { useState } from "react";

export default function MemberSearch() {
  const [passcode, setPasscode] = useState("");
  const [q, setQ] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode, q })
      });
      const data = await res.json();
      if (res.ok) setResult(data);
      else setError(data.error);
    } catch {
      setError("Search is unavailable right now. Please try again.");
    }
    setBusy(false);
  };

  return (
    <section id="directory" className="section">
      <div className="container">
        <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--vermilion)", fontWeight: 700, margin: "0 0 0.4rem" }}>
          Members Only
        </p>
        <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: "0 0 1.25rem", fontWeight: 600, lineHeight: 1.15 }}>
          Member Directory
        </h2>

        <form onSubmit={handleSubmit} className="card-lg" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="grid-2">
            <div>
              <label htmlFor="d-pass" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>Members passcode</label>
              <input id="d-pass" type="password" className="input" required value={passcode} onChange={(e) => setPasscode(e.target.value)} />
            </div>
            <div>
              <label htmlFor="d-q" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>Name, apartment or sector</label>
              <input id="d-q" type="search" className="input" required minLength={3} maxLength={50} value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., Sinha Sector 6" />
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={busy} style={{ alignSelf: "flex-start" }}>
            {busy ? "Searching…" : "Search"}
          </button>
          {error && <div role="alert" style={{ fontSize: "0.78rem", color: "var(--vermilion)", fontWeight: 600 }}>{error}</div>}
        </form>

        {result && (
          <div aria-live="polite" style={{ marginTop: "1.25rem" }}>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              {result.members.length === 0
                ? "No members found."
                : result.more
                  ? `Showing the first ${result.members.length} matches. Add more detail to narrow the search.`
                  : `${result.members.length} found.`}
            </p>
            <div className="grid-3">
              {result.members.map((m, i) => (
                <div key={i} className="card">
                  <strong>{m.name}</strong>
                  {m.phone && <div className="font-mono" style={{ fontSize: "0.8rem" }}>{m.phone}</div>}
                  {m.address && <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{m.address}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
