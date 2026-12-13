
# ---------- BUILD ----------
FROM node:22-bookworm-slim AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run tsc:compile
RUN npm prune --omit=dev --ignore-scripts


# ---------- PRODUCTION ----------
FROM node:22-bookworm-slim AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

# Copy real static assets
COPY --from=builder /app/static ./static

RUN chown -R node:node /app

USER node

EXPOSE 3000

CMD ["node", "dist/app.js"]
