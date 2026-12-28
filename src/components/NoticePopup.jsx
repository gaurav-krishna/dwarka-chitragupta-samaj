import { useEffect, useState } from "react";
import { NOTICES } from "../data/samajData";

// en-CA formats as YYYY-MM-DD; dates are judged in India time.
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const current = NOTICES.filter((n) => !n.until || n.until >= today);

export default function NoticePopup() {
  const [open, setOpen] = useState(current.length > 0);
  const close = () => setOpen(false);

  useEffect(() => {
    const dialog = document.getElementById("notice-popup");
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  if (!open) return null;

  // A native modal dialog keeps the page behind it inactive and closes on Escape.
  return (
    <dialog id="notice-popup" className="modal-panel notice-popup" aria-labelledby="notice-heading" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div style={{ padding: "1.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
          <h2 id="notice-heading" className="font-serif" style={{ margin: 0, fontSize: "1.5rem", fontWeight: 600, color: "var(--vermilion)" }}>
            Latest Updates
          </h2>
          <button type="button" autoFocus onClick={close} aria-label="Close" style={{ padding: "0.35rem 0.6rem", borderRadius: "9999px", border: "1px solid var(--border)", background: "var(--bg)", cursor: "pointer" }}>
            ✕
          </button>
        </div>

        {current.map((n) => (
          <div key={n.title} className="card" style={{ marginBottom: "0.75rem" }}>
            <strong>{n.title}</strong>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.875rem", color: "var(--muted)" }}>{n.text}</p>
            {n.link && (
              <a href={n.link.href} onClick={close} className="btn-primary" style={{ marginTop: "0.75rem", fontSize: "0.8rem" }}>
                {n.link.label}
              </a>
            )}
          </div>
        ))}

        <button type="button" className="btn-outline" onClick={close}>Continue to website</button>
      </div>
    </dialog>
  );
}
