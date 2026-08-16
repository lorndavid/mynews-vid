# ── Dependencies ────────────────────────────────────────────────────────────
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ── Build ───────────────────────────────────────────────────────────────────
FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The frontend proxies the backend through a same-origin rewrite; the backend
# URL is baked in at build time so rewrites point at the right service.
ARG API_URL=http://backend:4000
ENV API_URL=${API_URL}
# NEXT_PUBLIC_* vars are inlined at build time: "api" makes the homepage
# (and other migrated pages) read from the backend instead of mock data.
ARG DATA_SOURCE=mock
ENV NEXT_PUBLIC_DATA_SOURCE=${DATA_SOURCE}
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ── Runtime ─────────────────────────────────────────────────────────────────
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs

COPY --from=build --chown=nextjs:nextjs /app/.next ./.next
COPY --from=build --chown=nextjs:nextjs /app/public ./public
COPY --from=build --chown=nextjs:nextjs /app/package.json ./package.json
COPY --from=build --chown=nextjs:nextjs /app/node_modules ./node_modules

USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["npm", "run", "start"]
