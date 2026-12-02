# syntax=docker/dockerfile:1

FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN apk add --no-cache libc6-compat dumb-init

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm install --no-audit --no-fund && npm cache clean --force

FROM base AS dev
ENV NODE_ENV=development
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node . .
RUN mkdir -p /app/.next && chown -R node:node /app
USER node
EXPOSE 3000
ENTRYPOINT ["dumb-init", "--"]
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

FROM deps AS builder
ARG NEXT_PUBLIC_SERVER_ORIGIN
ARG NEXT_PUBLIC_SERVER_API_URL
ARG SERVER_ORIGIN
ARG SERVER_API_URL
ENV NEXT_PUBLIC_SERVER_ORIGIN=${NEXT_PUBLIC_SERVER_ORIGIN}
ENV NEXT_PUBLIC_SERVER_API_URL=${NEXT_PUBLIC_SERVER_API_URL}
ENV SERVER_ORIGIN=${SERVER_ORIGIN}
ENV SERVER_API_URL=${SERVER_API_URL}
COPY . .
RUN npm run build && npm prune --omit=dev && npm cache clean --force

FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/next.config.js ./
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
USER node
EXPOSE 3000
ENTRYPOINT ["dumb-init", "--"]
CMD ["./node_modules/.bin/next", "start", "-H", "0.0.0.0"]
