const MAX_RESULTS = 20;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function passcodeMatches(given, expected) {
  const hash = (s) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return crypto.subtle.timingSafeEqual(await hash(given), await hash(expected));
}

async function searchMembers(request, env) {
  // Limit before checking the passcode, so it also slows down guessing.
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success } = await env.SEARCH_LIMIT.limit({ key: ip });
  if (!success) return json({ error: "Too many searches. Please wait a minute." }, 429);

  if (!env.MEMBERS_PASSCODE) return json({ error: "Member search is not set up yet." }, 503);

  const body = await request.json().catch(() => null);
  if (!(await passcodeMatches(String(body?.passcode ?? ""), env.MEMBERS_PASSCODE))) {
    return json({ error: "Incorrect passcode." }, 401);
  }

  const terms = String(body.q ?? "").slice(0, 50).toLowerCase().split(/\s+/).filter(Boolean).slice(0, 5);
  if (!terms.some((t) => t.length >= 3)) return json({ error: "Type at least 3 characters." }, 400);

  const where = terms.map(() => "instr(lower(name || ' ' || address), ?) > 0").join(" AND ");
  const { results } = await env.DB.prepare(
    `SELECT name, phone, address FROM members WHERE ${where} ORDER BY name LIMIT ${MAX_RESULTS + 1}`
  )
    .bind(...terms)
    .all();

  return json({ members: results.slice(0, MAX_RESULTS), more: results.length > MAX_RESULTS });
}

// Form field -> maximum length. The order matches the INSERT below.
const FIELDS = { name: 80, father: 80, age: 3, email: 120, occ: 100, mobile: 10, address: 300, family: 500, utr: 12, amount: 6 };

// Enrolment stays closed until both settings are filled in.
const paymentSettings = (env) =>
  env.UPI_ID && env.ENROL_FEE ? { upiId: env.UPI_ID, payee: env.UPI_PAYEE, fee: env.ENROL_FEE } : null;

async function enrol(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success } = await env.ENROL_LIMIT.limit({ key: ip });
  if (!success) return json({ error: "Too many attempts. Please wait a minute." }, 429);

  const settings = paymentSettings(env);
  if (!settings) return json({ error: "Online enrolment is not open yet." }, 503);

  const body = await request.json().catch(() => null);
  const f = {};
  for (const [key, max] of Object.entries(FIELDS)) {
    f[key] = String(body?.[key] ?? "").trim();
    if (f[key].length > max) return json({ error: `The ${key} field is too long.` }, 400);
  }
  if (!f.name || !f.father || !f.email.includes("@")) return json({ error: "Please fill in all required fields." }, 400);
  if (!/^[6-9]\d{9}$/.test(f.mobile)) return json({ error: "Enter a 10-digit mobile number." }, 400);
  if (!/^\d{12}$/.test(f.utr)) return json({ error: "Enter the 12-digit UPI reference (UTR) number." }, 400);

  if (!/^\d+$/.test(f.amount) || Number(f.amount) < Number(settings.fee)) {
    return json({ error: `The minimum amount is ₹${settings.fee}.` }, 400);
  }

  try {
    const row = await env.DB.prepare(
      `INSERT INTO enrolments (name, father, age, email, occupation, mobile, address, family, utr, amount)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
    )
      .bind(...Object.keys(FIELDS).map((key) => f[key]))
      .first();
    return json({ reference: `DCS-${row.id}` }, 201);
  } catch (e) {
    if (String(e).includes("UNIQUE")) return json({ error: "This UPI reference has already been submitted." }, 409);
    throw e;
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/members" && request.method === "POST") return searchMembers(request, env);
    if (pathname === "/api/enrol") {
      if (request.method === "POST") return enrol(request, env);
      return json(paymentSettings(env) ?? {});
    }
    return new Response("Not found", { status: 404 });
  }
};
