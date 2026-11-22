# ==============================================================================
# Multi-Stage Production Dockerfile - ShopisyERP Backend
# High-concurrency Node.js architecture with security & non-root container user
# ==============================================================================

FROM node:20-alpine AS base
WORKDIR /usr/src/app
RUN apk add --no-cache curl

FROM base AS dependencies
COPY package*.json ./
RUN npm ci --omit=dev

FROM base AS release
ENV NODE_ENV=production
WORKDIR /usr/src/app

COPY --from=dependencies /usr/src/app/node_modules ./node_modules
COPY . .

# Run as non-root user for enterprise container security
USER node

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:4000/api/health || exit 1

CMD ["node", "src/server.js"]
