const express = require('express'); 
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const app = express(); 
const connectDB = require('./config/db.js');

const routes = require('./routes/index.route.js');
const errorHandler = require('./middlewares/error.middleware.js');

// Connect to Database
connectDB();

// Global Middlewares
app.use(express.json({ limit: '1mb' }));
app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*',
  credentials: true
}));
app.use(helmet());
app.use(morgan('dev'));

// Lightweight Prometheus metrics & in-memory rate-limit protection
const metrics = { totalRequests: 0, errorRequests: 0, startTime: Date.now() };
const rateStore = new Map();

app.use((req, res, next) => {
  metrics.totalRequests += 1;
  res.on('finish', () => {
    if (res.statusCode >= 500) metrics.errorRequests += 1;
  });

  // Basic sliding-window rate limit (120 req/min per IP)
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = rateStore.get(ip) || { count: 0, resetAt: now + 60000 };
  if (now > entry.resetAt) {
    entry.count = 1;
    entry.resetAt = now + 60000;
  } else {
    entry.count += 1;
  }
  rateStore.set(ip, entry);
  if (entry.count > 120) {
    return res.status(429).json({ message: 'Too many requests, please slow down.' });
  }
  next();
});

app.get('/metrics', (req, res) => {
  const mem = process.memoryUsage();
  const uptime = process.uptime();
  res.setHeader('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');
  res.send([
    '# HELP shopisy_http_requests_total Total HTTP requests handled',
    '# TYPE shopisy_http_requests_total counter',
    `shopisy_http_requests_total ${metrics.totalRequests}`,
    '# HELP shopisy_http_errors_total Total HTTP 5xx errors',
    '# TYPE shopisy_http_errors_total counter',
    `shopisy_http_errors_total ${metrics.errorRequests}`,
    '# HELP process_uptime_seconds Process uptime in seconds',
    '# TYPE process_uptime_seconds gauge',
    `process_uptime_seconds ${uptime.toFixed(2)}`,
    '# HELP process_resident_memory_bytes Resident memory size in bytes',
    '# TYPE process_resident_memory_bytes gauge',
    `process_resident_memory_bytes ${mem.rss}`,
    ''
  ].join('\n'));
});

// API Routes
app.use('/api', routes);

// Error Handling Middleware (must always be registered after routes)
app.use(errorHandler);

module.exports = app;
