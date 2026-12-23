import { createRateLimiter, visitorIp } from "../src/lib/rateLimit.ts";

/**
 * Delivers the contact form to the owner's Google Form from the server. A browser
 * can only post there with "no-cors", which hides whether Google accepted it.
 */
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxhyEHNGsVK5Czr7yWt4QvY6eBjAWR9Y02JM13l3T7vnbLTw/formResponse";
const FIELDS = {
  name: { entry: "entry.1884265043", max: 200 },
  email: { entry: "entry.1212348438", max: 320 },
  message: { entry: "entry.813454657", max: 5000 },
} as const;
const MAX_REQUEST_BYTES = 40_000;
const FORM_TIMEOUT_MS = 10_000;
const limitVisitor = createRateLimiter([{ limit: 5, ms: 10 * 60_000 }]);

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function fetchContact(request: Request): Promise<Response> {
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
  const origin = request.headers.get("origin");
  try {
    if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: "Origin not allowed" }, 403);
  } catch { return json({ error: "Origin not allowed" }, 403); }
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Use JSON" }, 415);

  const form = new URLSearchParams();
  try {
    const raw = await request.text();
    if (raw.length > MAX_REQUEST_BYTES) return json({ error: "Message too large" }, 413);
    const body = JSON.parse(raw);
    for (const [name, { entry, max }] of Object.entries(FIELDS)) {
      const value = typeof body?.[name] === "string" ? body[name].trim() : "";
      if (!value || value.length > max) return json({ error: `Invalid ${name}` }, 400);
      form.set(entry, value);
    }
  } catch { return json({ error: "Invalid JSON" }, 400); }
  if (!/^[^\s@]+@[^\s@]+$/.test(form.get(FIELDS.email.entry)!)) return json({ error: "Invalid email" }, 400);

  const ip = visitorIp(request);
  const wait = ip ? limitVisitor(ip) : 0;
  if (wait) return json({ error: "Too many messages" }, 429, { "Retry-After": String(wait) });

  try {
    const response = await fetch(FORM_URL, { method: "POST", body: form, signal: AbortSignal.timeout(FORM_TIMEOUT_MS) });
    await response.body?.cancel();
    // A closed or sign-in-only form redirects elsewhere and still answers 200.
    const accepted = response.ok && new URL(response.url).pathname.endsWith("/formResponse");
    if (accepted) return json({ ok: true });
    console.warn("portfolio_contact_not_delivered", { status: response.status });
  } catch (error) {
    console.warn("portfolio_contact_not_delivered", { reason: error instanceof Error ? error.name : "unknown" });
  }
  return json({ error: "The message was not delivered" }, 502);
}

export default { fetch: (request: Request) => fetchContact(request) };
