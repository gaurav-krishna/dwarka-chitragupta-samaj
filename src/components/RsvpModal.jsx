import { useState } from "react";
import { SAMAJ_INFO } from "../data/samajData";

export default function RsvpModal({ open, onClose, onToast }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onToast(`RSVP confirmed for ${name.trim()} (${guests} guests)!`);
    setName("");
    setPhone("");
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel fade-in">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <p style={{ margin: "0 0 0.2rem", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, color: "var(--vermilion)" }}>
              24th Annual Mahotsav
            </p>
            <h3 className="font-serif" style={{ margin: 0, fontSize: "1.55rem", fontWeight: 600 }}>
              Sri Chitragupta Puja RSVP
            </h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" style={{ padding: "0.35rem 0.6rem", borderRadius: "9999px", border: "1px solid var(--border)", background: "var(--bg)", cursor: "pointer" }}>
            ✕
          </button>
        </div>

        <div style={{ borderRadius: "1rem", padding: "0.9rem 1rem", background: "rgba(245, 158, 11, 0.12)", border: "1px solid rgba(245, 158, 11, 0.28)", fontSize: "0.78rem", marginBottom: "1rem" }}>
          <div style={{ fontWeight: 700 }}>{SAMAJ_INFO.mahotsavDate}</div>
          <div style={{ color: "var(--muted)", marginTop: "0.2rem" }}>{SAMAJ_INFO.title} · Sector 12, Pocket-6, Dwarka</div>
          <div style={{ color: "var(--muted)", marginTop: "0.15rem" }}>RSVP Desk: {SAMAJ_INFO.rsvpNumbers.join(" · ")}</div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
          <div className="grid-2">
            <input className="input" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" />
            <select className="input" value={guests} onChange={(e) => setGuests(e.target.value)}>
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="4">4 guests (family)</option>
              <option value="6">6+ guests</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Confirm Mahotsav RSVP
          </button>
        </form>
      </div>
    </div>
  );
}
