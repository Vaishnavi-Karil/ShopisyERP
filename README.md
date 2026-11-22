# 🛒 Shopisy ERP — Enterprise E-Commerce & Retail Backend System

[![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green.svg?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v4.19-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-v7.0-brightgreen.svg?logo=mongodb)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-v7.2%20Cache-red.svg?logo=redis)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose%20Ready-blue.svg?logo=docker)](https://www.docker.com/)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blueviolet.svg?logo=github-actions)](https://github.com/features/actions)
[![JWT Auth](https://img.shields.io/badge/JWT-Protected-blue.svg?logo=jsonwebtokens)](https://jwt.io/)
[![Security](https://img.shields.io/badge/Security-Helmet%20%7C%20CORS%20%7C%20Bcrypt-orange.svg)](https://helmetjs.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

An enterprise-grade, high-concurrency modular backend architecture for scalable E-Commerce and Enterprise Resource Planning (ERP). Engineered using **Node.js, Express.js, MongoDB (Mongoose), Redis In-Memory Caching, Docker Multi-Container Orchestration, and JWT Role-Based Access Control (RBAC)** to deliver sub-millisecond query responses, high-throughput product cataloging, and resilient transactional order fulfillment.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    Client["Client Applications (React SPA / Mobile / Enterprise HMI)"] --> Gateway["Express API Gateway (/api)"]
    
    subgraph Security & Middleware Pipeline
        Gateway --> Helmet["Helmet.js (Security Headers)"]
        Gateway --> CORS["CORS Origin Validator"]
        Gateway --> Morgan["Morgan (Telemetry & Audit Logs)"]
        Gateway --> Validate["Zod Schema Validation Middleware"]
        Gateway --> AuthMid["JWT Auth & RBAC Security Middleware"]
    end
    
    subgraph High-Concurrency In-Memory Caching
        AuthMid --> CacheCheck{"Cache Hit in Redis?"}
        CacheCheck -- YES (Sub-ms) --> CacheResponse["Return 200 OK (X-Cache: HIT)"]
        CacheCheck -- NO --> Controllers["Modular API Controllers"]
    end
    
    subgraph Modular Business Domains
        Controllers --> HealthCtrl["Health & Observability (/health)"]
        Controllers --> AuthCtrl["Identity & Auth (/auth)"]
        Controllers --> UserCtrl["User Management (/users)"]
        Controllers --> ProdCtrl["Product Catalog (/products)"]
        Controllers --> CatCtrl["Taxonomy & Categories (/categories)"]
    end
    
    subgraph Persistence & Cluster
        Controllers --> Mongoose["Mongoose ODM Models"]
        Mongoose --> MongoDB[("MongoDB 7.0 Cluster")]
        Controllers -. Write Invalidation .-> Redis[("Redis 7.2 In-Memory Store")]
    end
    
    subgraph Resilience & Error Handling
        Gateway -.-> GlobalErr["Centralized RFC 7807 Error Normalizer"]
    end
```

---

## ✨ Enterprise Architectural Highlights

- ⚡ **Redis Sub-Millisecond Caching Layer:** Read-heavy endpoints (catalog, categories, featured products) utilize an active Redis cache with automatic cache-invalidation on create/update mutations. Returns standard `X-Cache: HIT` and `X-Cache: MISS` telemetry headers.
- 🐳 **Multi-Stage Docker & Compose Orchestration:** Zero-friction local and cloud deployments with multi-stage build optimization, Alpine Linux footprint, non-root user permissions, and persistent volume networks.
- 🛡️ **Hardened RBAC Security & Payload Validation:** Secure password hashing with salt-rounds via `bcrypt`, strict JWT authentication, role verification (Admin, Manager, Customer), and schema sanitization at network boundaries.
- 🩺 **Kubernetes & Cloud Readiness:** Built-in `/api/health` readiness and liveness probe reporting node process uptime, heap memory consumption, MongoDB cluster status, and Redis cache health.
- 🚀 **Continuous Integration (CI/CD):** Automated GitHub Actions pipeline executing code quality linting, security vulnerability checks, and container image compilation on every pull request.

---

## 🗄️ Database Schema Entities

| Entity | Model File | Description |
| :--- | :--- | :--- |
| **Users** | `src/models/User.js` | User identities, hashed credentials, roles (`admin`, `user`), profile metadata |
| **Categories** | `src/models/Category.js` | Hierarchical taxonomy, parent categories, slug generation, active state |
| **Products** | `src/models/Products.js` | SKU, inventory stock levels, category relations, pricing, media assets |
| **Cart** | `src/models/Cart.js` | Real-time session cart, quantity counters, discount snapshots |
| **Order** | `src/models/Order.js` | Placed orders, shipping coordinates, line item history, tracking codes |
| **Payment** | `src/models/Payment.js` | Payment transaction records, gateway references, settlement state |

---

## 🚀 One-Command Quickstart (Docker Compose)

The easiest way to launch the complete enterprise ecosystem (Node.js API + MongoDB + Redis Cache) is using Docker:

```bash
# 1. Clone the repository
git clone https://github.com/Vaishnavi-Karil/ShopisyERP.git
cd ShopisyERP

# 2. Boot all containers in detached mode
docker compose up -d --build

# 3. Verify container health status
docker compose ps
```

The API will be available instantly at `http://localhost:4000/api`.

---

## 💻 Manual Local Development

### 1. Install Dependencies
```bash
cd backend-monolitic
npm install
```

### 2. Configure Environment Variables
Create `.env` inside `backend-monolitic/`:
```env
PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/shopisy_db
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Launch Development Server
```bash
npm run dev
```

---

## 🩺 System Observability & Health Check

Test system health and container readiness:
```bash
curl http://localhost:4000/api/health
```

**Response Payload:**
```json
{
  "status": "healthy",
  "uptime": "142.30 seconds",
  "timestamp": "2026-11-22T09:05:00.000Z",
  "environment": "production",
  "system": {
    "nodeVersion": "v20.18.0",
    "memoryUsage": "42 MB",
    "platform": "linux"
  },
  "services": {
    "database": "healthy",
    "cacheEngine": "healthy"
  }
}
```

---

## 📜 License
This project is open-source and distributed under the [MIT License](LICENSE).
