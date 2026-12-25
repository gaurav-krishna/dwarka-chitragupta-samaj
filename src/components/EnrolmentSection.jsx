import { useState } from "react";
import { SAMAJ_INFO } from "../data/samajData";

export default function EnrolmentSection({ onToast }) {
  const [form, setForm] = useState({
    name: "",
    father: "",
    age: "",
    email: "",
    occ: "",
    mobile: "",
    address: "",
    family: ""
  });
  const [error, setError] = useState("");
  const [pass, setPass] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.father.trim() || !form.email.includes("@") || !form.mobile.trim()) {
      setError("Please fill in Name, Father’s/Husband’s Name, a valid Email, and Mobile number.");
      return;
    }
    setError("");
    const id = "DCS-" + Math.floor(10000 + Math.random() * 90000);
    setPass({ ...form, id });
    onToast(`Digital Pass ${id} generated`);
  };

  const handleReset = () => {
    setForm({ name: "", father: "", age: "", email: "", occ: "", mobile: "", address: "", family: "" });
    setPass(null);
  };

  return (
    <section id="enrol" className="section band-warm">
      <div className="container">
        <div className="split-5-7">
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--vermilion)", fontWeight: 700, margin: "0 0 0.4rem" }}>
                Membership
              </p>
              <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)", margin: 0, fontWeight: 600, lineHeight: 1.15 }}>
                Enrol with {SAMAJ_INFO.title}
              </h2>
            </div>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.95rem" }}>
              Complete the digital enrolment form to generate an instant Samaj Member Pass preview and connect with our Dwarka secretariat.
            </p>

            <dl style={{ borderTop: "1px solid var(--border)", paddingTop: "1.1rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem", fontSize: "0.875rem" }}>
              <div>
                <dt style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Registered Office</dt>
                <dd style={{ margin: "0.15rem 0 0", fontWeight: 500 }}>{SAMAJ_INFO.office}</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Registration &amp; PAN</dt>
                <dd className="font-mono" style={{ margin: "0.15rem 0 0", fontSize: "0.78rem" }}>
                  Regn. No. {SAMAJ_INFO.regnNo} · PAN: {SAMAJ_INFO.panNo}
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.75rem", color: "var(--muted)" }}>E-mail &amp; Helpline</dt>
                <dd style={{ margin: "0.15rem 0 0" }}>{SAMAJ_INFO.email} · {SAMAJ_INFO.helpline}</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Mahotsav RSVP Desk</dt>
                <dd style={{ margin: "0.15rem 0 0" }}>{SAMAJ_INFO.rsvpNumbers.join(" · ")}</dd>
              </div>
            </dl>
          </div>

          <div className="card-lg">
            {!pass ? (
              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="grid-2">
                  <div>
                    <label htmlFor="f-name" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>1. Full Name *</label>
                    <input id="f-name" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="f-father" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>2. Father’s / Husband’s Name *</label>
                    <input id="f-father" className="input" required value={form.father} onChange={(e) => setForm({ ...form, father: e.target.value })} placeholder="Parent or spouse name" />
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label htmlFor="f-age" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>3. Age</label>
                    <input id="f-age" type="number" min="18" max="110" className="input" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="Years" />
                  </div>
                  <div>
                    <label htmlFor="f-email" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>Email Address *</label>
                    <input id="f-email" type="email" className="input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label htmlFor="f-occ" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>4. Occupation / Qualification</label>
                    <input id="f-occ" className="input" value={form.occ} onChange={(e) => setForm({ ...form, occ: e.target.value })} placeholder="e.g., Advocate, Engineer, Educator" />
                  </div>
                  <div>
                    <label htmlFor="f-mobile" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>Mobile / Phone *</label>
                    <input id="f-mobile" type="tel" className="input" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="10-digit mobile number" />
                  </div>
                </div>

                <div>
                  <label htmlFor="f-address" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>5. Present Address (Dwarka / Delhi-NCR)</label>
                  <textarea id="f-address" rows="2" className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Flat / Sector / Pocket, Dwarka, New Delhi" />
                </div>

                <div>
                  <label htmlFor="f-family" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.35rem" }}>6. Details of Spouse &amp; Children (Name &amp; Age)</label>
                  <textarea id="f-family" rows="2" className="input" value={form.family} onChange={(e) => setForm({ ...form, family: e.target.value })} placeholder="1) Spouse name (Age)&#10;2) Child 1 (Age), Child 2 (Age)" />
                </div>

                {error && <div style={{ fontSize: "0.78rem", color: "var(--vermilion)", fontWeight: 600 }}>{error}</div>}

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", paddingTop: "0.25rem" }}>
                  <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--muted)" }}>Digital Member Enrolment · {SAMAJ_INFO.title}.</p>
                  <button type="submit" className="btn-primary">Generate Member Pass</button>
                </div>
              </form>
            ) : (
              <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ borderRadius: "1rem", border: "1px solid rgba(245, 158, 11, 0.45)", background: "linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(185, 28, 28, 0.08))", padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(245, 158, 11, 0.3)", paddingBottom: "0.75rem", marginBottom: "1rem" }}>
                    <div>
                      <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, color: "var(--vermilion)" }}>{SAMAJ_INFO.title}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Provisional Digital Enrolment Pass</div>
                    </div>
                    <span className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 700, padding: "0.25rem 0.65rem", borderRadius: "9999px", background: "rgba(245, 158, 11, 0.25)", color: "#92400e" }}>
                      {pass.id}
                    </span>
                  </div>

                  <div className="grid-2" style={{ fontSize: "0.875rem", marginBottom: "1rem" }}>
                    <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Member Name</div><strong>{pass.name}</strong></div>
                    <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Father / Spouse</div><span>{pass.father}</span></div>
                    <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Mobile</div><span className="font-mono" style={{ fontSize: "0.8rem" }}>{pass.mobile}</span></div>
                    <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Email</div><span style={{ fontSize: "0.8rem" }}>{pass.email}</span></div>
                  </div>

                  <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--muted)", borderTop: "1px solid rgba(245, 158, 11, 0.3)", paddingTop: "0.75rem" }}>
                    To complete official registration, please share your details with <strong>{SAMAJ_INFO.email}</strong> or call <strong>7004078690</strong>.
                  </p>
                </div>

                <button type="button" onClick={handleReset} style={{ alignSelf: "flex-start", background: "none", border: "none", padding: 0, color: "var(--vermilion)", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
                  ← Register another family member
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
