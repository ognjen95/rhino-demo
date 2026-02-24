FROM node:20-alpine AS base
RUN corepack enable pnpm

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/project-a/package.json ./apps/project-a/
COPY apps/project-b/package.json ./apps/project-b/
COPY apps/project-c/package.json ./apps/project-c/
COPY packages/ui/package.json ./packages/ui/
COPY packages/types/package.json ./packages/types/
COPY packages/config/package.json ./packages/config/
COPY packages/constants/package.json ./packages/constants/
COPY packages/services/package.json ./packages/services/
COPY packages/utils/package.json ./packages/utils/
COPY packages/hooks/package.json ./packages/hooks/
COPY packages/typescript-config/package.json ./packages/typescript-config/
COPY packages/eslint-config/package.json ./packages/eslint-config/
RUN pnpm install --frozen-lockfile

FROM base AS builder
ARG BRAND_CODE
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/*/node_modules ./apps/
COPY --from=deps /app/packages/*/node_modules ./packages/
COPY . .
RUN pnpm build --filter ${BRAND_CODE}

FROM base AS runner
ARG BRAND_CODE
ENV NODE_ENV=production
ENV BRAND_CODE=${BRAND_CODE}
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/apps/${BRAND_CODE}/public ./apps/${BRAND_CODE}/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/${BRAND_CODE}/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/${BRAND_CODE}/.next/static ./apps/${BRAND_CODE}/.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["sh", "-c", "node apps/${BRAND_CODE}/server.js"]
