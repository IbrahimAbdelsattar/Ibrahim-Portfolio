import { renderDays, renderYear } from "../src/lib/skyline.ts";
import type { Day } from "../src/lib/skyline.ts";

const USER = "IbrahimAbdelsattar";
const TIMEOUT_MS = 8000;

/** GitHub's public calendar markup: a dated cell plus a tooltip holding the count. */
export function parseCalendar(html: string): Day[] {
  const dates = new Map<string, string>();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]*"[^>]*>/g)) {
    const id = tag.match(/\bid="([^"]+)"/)?.[1], date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    if (id && date) dates.set(id, date);
  }
  const days: Day[] = [];
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
    const date = dates.get(id), count = text.trim().match(/^(No|[\d,]+) contributions?/)?.[1];
    if (date && count) days.push({ date, count: count === "No" ? 0 : Number(count.replace(/,/g, "")) });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function get(url: string, fetcher: typeof fetch) {
  const response = await fetcher(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { "User-Agent": "profile-skyline", "X-Requested-With": "XMLHttpRequest" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response;
}

const sources: [string, (f: typeof fetch) => Promise<Day[]>][] = [
  ["github", async f => parseCalendar(await (await get(`https://github.com/users/${USER}/contributions`, f)).text())],
  ["mirror", async f => {
    const body = await (await get(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, f)).json() as { contributions?: Day[] };
    return (body.contributions ?? []).map(({ date, count }) => ({ date, count }));
  }],
];

export async function loadDays(fetcher: typeof fetch = fetch): Promise<{ days: Day[]; source: string }> {
  for (const [source, load] of sources) {
    try {
      const days = await load(fetcher);
      if (days.length >= 300) return { days, source };
      console.warn(`skyline: ${source} returned ${days.length} days`);
    } catch (error) {
      console.warn(`skyline: ${source} failed: ${error instanceof Error ? error.message : "unknown"}`);
    }
  }
  throw new Error("No contribution source available");
}

export async function fetchSkyline(request: Request, fetcher: typeof fetch = fetch): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  const query = new URL(request.url).searchParams;
  const options = { theme: query.get("theme") === "light" ? "light" as const : "dark" as const, mobile: query.get("size") === "mobile", still: query.get("motion") === "off" };
  try {
    const { days, source } = await loadDays(fetcher);
    return new Response((query.get("view") === "days" ? renderDays : renderYear)(days, options), { headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      // GitHub's image proxy must revalidate; Vercel's edge absorbs the traffic.
      "Cache-Control": "no-cache, max-age=0, must-revalidate",
      "Vercel-CDN-Cache-Control": "s-maxage=600, stale-while-revalidate=86400, stale-if-error=604800",
      "X-Skyline-Source": source,
    } });
  } catch {
    return new Response("Contribution data is unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

export default { fetch: (request: Request) => fetchSkyline(request) };
