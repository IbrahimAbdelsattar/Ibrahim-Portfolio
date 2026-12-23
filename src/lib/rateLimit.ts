export interface RateWindow { limit: number; ms: number }

/**
 * Per-visitor sliding-window limiter, kept in memory.
 *
 * Each serverless instance counts separately and forgets on restart, so this
 * slows scripted abuse but is not a hard spending cap. Keep a spending limit at
 * the AI provider as well.
 */
export function createRateLimiter(windows: RateWindow[], maxVisitors = 5000) {
  const longest = Math.max(...windows.map(window => window.ms));
  const visitors = new Map<string, number[]>();
  /** Records a request. Returns 0 when allowed, otherwise the seconds to wait. */
  return (visitor: string, now = Date.now()): number => {
    const times = (visitors.get(visitor) ?? []).filter(time => now - time < longest);
    // Re-inserting keeps the map ordered by last use, so the oldest is dropped first.
    visitors.delete(visitor);
    visitors.set(visitor, times);
    if (visitors.size > maxVisitors) visitors.delete(visitors.keys().next().value!);
    let wait = 0;
    for (const { limit, ms } of windows) {
      const recent = times.filter(time => now - time < ms);
      if (recent.length >= limit) wait = Math.max(wait, recent[recent.length - limit] + ms - now);
    }
    if (!wait) times.push(now);
    return Math.ceil(wait / 1000);
  };
}

/** Vercel sets x-forwarded-for itself, so visitors cannot forge it there. */
export const visitorIp = (request: Request): string | undefined =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
