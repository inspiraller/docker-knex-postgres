# -------------------------------
# Stage 1: Base deps (install pnpm + dependencies)
# -------------------------------
  FROM cgr.dev/chainguard/node:latest-dev AS deps

  WORKDIR /app
  USER root
  RUN npm install -g pnpm
  COPY package.json pnpm-lock.yaml ./
  RUN pnpm install
  
  # -------------------------------
  # Stage 2: Build TypeScript
  # -------------------------------
  FROM deps AS build
  
  WORKDIR /app
  COPY . .
  RUN pnpm build
  RUN pnpm prune --prod
  
  # -------------------------------
  # Stage 3: Runtime image (use non-dev image!)
  # -------------------------------
  FROM cgr.dev/chainguard/node:latest AS runtime
  
  WORKDIR /app
  
  COPY --from=build /app/dist ./dist
  COPY --from=build /app/node_modules ./node_modules
  COPY --from=build /app/package.json ./package.json
  
  # Chainguard non-dev images run as non-root by default
  # No need to specify USER
  
  CMD ["dist/db/seeds/001_seedAdminUser.js"]