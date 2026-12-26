import { useState } from "react";
import { SAMAJ_INFO } from "../data/samajData";

export default function Navbar({ onOpenRsvp }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#prayers", label: "Vandana & Aarti" },
    { href: "#vanshavali", label: "12 Kulas" },
    { href: "#heritage", label: "Heritage & Quiz" },
    { href: "#committee", label: "Committee" },
    { href: "#directory", label: "Directory" },
    { href: "#enrol", label: "Enrolment" }
  ];

  return (
    <>
      <div className="top-ribbon" />
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link" aria-label={SAMAJ_INFO.title}>
            <span className="brand-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="m14 7-4 6 2 1 4-6-2-1Z" />
              </svg>
            </span>
            <div style={{ minWidth: 0, lineHeight: 1.2 }}>
              <div className="font-serif" style={{ fontWeight: 600, fontSize: "1.05rem" }}>
                {SAMAJ_INFO.title}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                {SAMAJ_INFO.hindiTitle} · Regn. {SAMAJ_INFO.regnNo}
              </div>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button type="button" className="btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.75rem" }} onClick={onOpenRsvp}>
              Mahotsav RSVP
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{
                display: "inline-flex",
                padding: "0.45rem",
                borderRadius: "0.5rem",
                border: "1px solid var(--border)",
                background: "var(--card)",
                cursor: "pointer"
              }}
              className="mobile-toggle"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div style={{ borderTop: "1px solid var(--border)", background: "var(--card)", padding: "0.75rem 1.25rem 1rem" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }} aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    padding: "0.6rem 0",
                    borderBottom: "1px solid var(--border)",
                    textDecoration: "none",
                    color: "var(--fg)",
                    fontSize: "0.9rem",
                    fontWeight: 500
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
      <style>{`@media (min-width: 860px) { .mobile-toggle { display: none !important; } }`}</style>
    </>
  );
}
