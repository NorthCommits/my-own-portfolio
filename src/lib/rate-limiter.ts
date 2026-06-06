// Best-effort in-memory rate limiter (per-IP).
// Falls back gracefully; does NOT persist across serverless cold starts.
// If UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set, use Upstash instead.

const store = new Map<string, { count: number; resetAt: number; daily: number; dayReset: number }>();

const MINUTE_LIMIT = 8;
const DAILY_LIMIT = 120;

export function checkRateLimit(ip: string): { allowed: boolean; message?: string } {
  const now = Date.now();
  const minuteWindow = 60_000;
  const dayWindow = 86_400_000;

  let entry = store.get(ip);
  if (!entry || now > entry.resetAt) {
    entry = {
      count: 0,
      resetAt: now + minuteWindow,
      daily: entry?.daily ?? 0,
      dayReset: entry?.dayReset ?? now + dayWindow,
    };
  }
  if (now > entry.dayReset) {
    entry.daily = 0;
    entry.dayReset = now + dayWindow;
  }

  entry.count += 1;
  entry.daily += 1;
  store.set(ip, entry);

  if (entry.daily > DAILY_LIMIT) {
    return { allowed: false, message: "You've reached the daily limit for this chat. Come back tomorrow, or email Swapnil directly." };
  }
  if (entry.count > MINUTE_LIMIT) {
    const wait = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, message: `Slow down a little — try again in ${wait}s.` };
  }
  return { allowed: true };
}
