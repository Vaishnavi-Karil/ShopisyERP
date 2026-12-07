# Contributing to ShopisyERP

Welcome! **ShopisyERP** is a modular E-Commerce & ERP backend built with Node.js, Express, MongoDB, and JWT RBAC. Contributions from learners, students, and open-source developers are welcome.

## Ways to Contribute
- **API & Validation:** Add unit/integration tests, request validation, or Swagger/OpenAPI docs.
- **Performance & Security:** Improve Mongoose indexing, rate limiting, or caching strategies.
- **Documentation:** Clarify Docker setup and environment variables.

## Local Development Setup
1. Fork and clone this repository.
2. Copy `.env.example` to `.env` inside `backend-monolitic/` and configure `MONGO_URI` + `JWT_SECRET`.
3. Run with Docker or Node.js:
   ```bash
   docker-compose up --build
   ```
   Or locally:
   ```bash
   cd backend-monolitic
   npm install
   npm run dev
   ```
4. Open a Pull Request from a clean feature branch.
