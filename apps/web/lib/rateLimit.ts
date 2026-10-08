import { redis } from "./redis";

// Sliding-window-ish rate limit using Redis: INCR a counter keyed by
// whatever you pass in (IP, email, etc.), set it to expire after the
// window on its first hit. If the count exceeds the limit before the
// window expires, the caller is blocked until it does.
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; remaining: number }> {
  const redisKey = `ratelimit:${key}`;
  const count = await redis.incr(redisKey);

  if (count === 1) {
    await redis.expire(redisKey, windowSeconds);
  }

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
  };
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}
