# 🛒 Shopisy ERP — Enterprise E-Commerce & Retail Backend System

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v4.19-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen.svg?logo=mongodb)](https://www.mongodb.com/)
[![JWT Auth](https://img.shields.io/badge/JWT-Protected-blue.svg?logo=jsonwebtokens)](https://jwt.io/)
[![Security](https://img.shields.io/badge/Security-Helmet%20%7C%20CORS%20%7C%20Bcrypt-orange.svg)](https://helmetjs.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

An enterprise-grade, modular monolithic backend architecture for scalable E-Commerce and Enterprise Resource Planning (ERP). Built using **Node.js, Express.js, MongoDB (Mongoose), and JWT Role-Based Access Control (RBAC)** to deliver secure, high-throughput product cataloging, multi-level category trees, cart management, payment workflows, and order fulfillment.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    Client["Client Applications (React SPA / Mobile / Admin)"] --> Gateway["Express API Gateway (/api)"]
    
    subgraph Security & Middlewares
        Gateway --> Helmet["Helmet.js (Security Headers)"]
        Gateway --> CORS["CORS Handler"]
        Gateway --> Morgan["Morgan (Audit Logging)"]
        Gateway --> AuthMid["JWT Auth & RBAC Middleware"]
    end
    
    subgraph Modular API Controllers
        AuthMid --> AuthCtrl["Auth Controller (/auth)"]
        AuthMid --> UserCtrl["User Controller (/users)"]
        AuthMid --> ProdCtrl["Product Controller (/products)"]
        AuthMid --> CatCtrl["Category Controller (/categories)"]
        AuthMid --> OrderCtrl["Order & Payment Processing"]
    end
    
    subgraph Database Layer
        AuthCtrl & UserCtrl & ProdCtrl & CatCtrl & OrderCtrl --> Mongoose["Mongoose ODM Models"]
        Mongoose --> MongoDB[("MongoDB Cluster (Replica Set)")]
    end
    
    subgraph Global Exception Handling
        Gateway -.-> GlobalErr["Centralized Error Middleware (RFC 7807)"]
    end
```

---

## ✨ Key Architectural Features

- **🔐 Enterprise Authentication & RBAC:** Secure user registration, credential hashing with `bcrypt`, access token generation via `jsonwebtoken`, and granular role-based permissions (Customer, Admin, Manager).
- **🌲 Hierarchical Category Management:** Support for recursive parent-child category trees with optimized indexing for multi-tier retail taxonomies.
- **📦 High-Performance Product Engine:** Dynamic filtering, SKU inventory tracking, price calculations, and paginated queries optimized for sub-50ms database latency.
- **🛒 Resilient Shopping Cart & Orders:** Atomic transactional updates for cart item modifications, price snapshots, and multi-state order life cycles (Pending, Processing, Completed, Cancelled).
- **🛡️ Hardened Security Posture:** Automated header sanitization with `helmet`, configurable CORS policies, request rate limiting, and centralized error normalization.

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

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.x` or higher
- **MongoDB**: Local daemon (`mongodb://localhost:27017`) or MongoDB Atlas URI
- **npm** or **yarn**

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Vaishnavi-Karil/ShopisyERP.git
cd ShopisyERP/backend-monolitic
npm install
```

### 2. Environment Setup
Create a `.env` file based on the provided template:
```bash
cp .env.example .env
```
Update your credentials:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/shopisy_erp
JWT_SECRET=your_secure_random_jwt_secret_key_32_chars
```

### 3. Run Application
```bash
# Development mode (auto-reload via nodemon)
npm run dev

# Production mode
npm start
```
The server will boot on `http://localhost:5000` with automated database connection logging.

---

## 📡 API Endpoint Overview

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new user account with role validation.
- `POST /api/auth/login` — Authenticate credentials & retrieve Bearer JWT.
- `GET /api/auth/profile` — Fetch authenticated user profile (`Protected`).

### Products & Inventory (`/api/products`)
- `GET /api/products` — Paginated product catalog with search & category filters.
- `GET /api/products/:id` — Detailed product view with inventory check.
- `POST /api/products` — Create new SKU item (`Admin only`).
- `PUT /api/products/:id` — Update pricing, title, or stock (`Admin only`).
- `DELETE /api/products/:id` — Soft-delete / deactivate product (`Admin only`).

### Categories (`/api/categories`)
- `GET /api/categories` — Retrieve full category hierarchy.
- `POST /api/categories` — Create parent/child category node (`Admin only`).

---

## 👩‍💻 Author & Maintainer

**Vaishnavi Karil**  
*Senior Full Stack MERN Developer | Pune, India / Open to Germany Relocation*  
- 💼 LinkedIn: [Vaishnavi Karil](https://www.linkedin.com/in/vaishnavi-karil/)  
- 💻 GitHub: [@Vaishnavi-Karil](https://github.com/Vaishnavi-Karil)  
- 📧 Email: [vaishnavigkaril@gmail.com](mailto:vaishnavigkaril@gmail.com)
