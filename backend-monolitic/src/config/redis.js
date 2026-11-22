/**
 * Redis In-Memory Caching & Telemetry Layer
 * Handles high-concurrency caching, session storage, and rate-limiting buffers.
 */
const Redis = require('ioredis');

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const REDIS_PORT = process.env.REDIS_PORT || 6379;

let redisClient = null;

try {
  redisClient = new Redis({
    host: REDIS_HOST,
    port: Number(REDIS_PORT),
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    retryStrategy(times) {
      if (times > 3) {
        return null; // Stop reconnecting if local Redis is absent
      }
      return Math.min(times * 100, 2000);
    }
  });

  redisClient.on('connect', () => {
    console.log(`[Cache] Connected to Redis Cache Engine at ${REDIS_HOST}:${REDIS_PORT}`);
  });

  redisClient.on('error', (err) => {
    console.warn(`[Cache Warning] Redis offline or unconfigured: ${err.message}`);
  });
} catch (err) {
  console.warn(`[Cache Warning] Redis initialization skipped: ${err.message}`);
}

/**
 * Cache middleware with automatic invalidation & cache header
 * @param {number} ttlInSeconds - Time to live in seconds
 */
const cacheMiddleware = (ttlInSeconds = 300) => {
  return async (req, res, next) => {
    if (!redisClient || redisClient.status !== 'ready') {
      return next(); // Fallback to DB seamlessly if Redis is offline
    }

    const key = `cache:${req.originalUrl || req.url}`;
    try {
      const cachedData = await redisClient.get(key);
      if (cachedData) {
        res.setHeader('X-Cache', 'HIT');
        return res.status(200).json(JSON.parse(cachedData));
      }

      // Intercept res.json to cache response
      const originalJson = res.json.bind(res);
      res.json = (body) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          redisClient.setex(key, ttlInSeconds, JSON.stringify(body)).catch(() => {});
        }
        res.setHeader('X-Cache', 'MISS');
        return originalJson(body);
      };

      next();
    } catch (error) {
      console.warn(`[Cache Middleware Error] ${error.message}`);
      next();
    }
  };
};

module.exports = {
  redisClient,
  cacheMiddleware
};
