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

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/members" && request.method === "POST") return searchMembers(request, env);
    return new Response("Not found", { status: 404 });
  }
};
