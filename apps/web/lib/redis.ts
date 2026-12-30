import Redis from 'ioredis';

// Used for auth-context caching (see @campusos/shared/auth) and later
// for search/notification fan-out queues.
export const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  retryStrategy(times) {
    if (times > 3) return null;
    return Math.min(times * 100, 1000);
  },
});

// Suppress unhandled crash events if Redis is temporarily offline during build or dev
redis.on('error', () => {
  // Gracefully ignored
});
