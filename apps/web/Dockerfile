FROM oven/bun:1.4.0 AS builder
WORKDIR /app

COPY . .
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --frozen-lockfile

ENV NODE_ENV=production \
    SKIP_ENV_VALIDATION=1 \
    VARLOCK_SKIP_VALIDATION=1 \
    VARLOCK_SKIP_CODEGEN=1

# Build-only env (varlock validates it at build time) comes in as a BuildKit
# secret, never as ENV, so no value is baked into an image layer.
RUN --mount=type=secret,id=web_env,target=/app/apps/web/.env.local \
    cd apps/web && bun run build

FROM node:24-slim AS runner
WORKDIR /app

ENV NODE_ENV=production \
    TZ=UTC \
    PORT=5001 \
    HOST=0.0.0.0 \
    VARLOCK_SKIP_VALIDATION=1 \
    VARLOCK_SKIP_CODEGEN=1

COPY --from=builder /app /app

EXPOSE 5001

WORKDIR /app/apps/web
USER node

CMD ["sh", "-c", "node /app/scripts/migrate.mjs && exec node .output/server/index.mjs"]
