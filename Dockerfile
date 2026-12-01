# Phone B Tier 1 (built from specification v0.7.14). Not built or run by the author: see README.
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npx tsc -p tsconfig.json

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
# No runtime dependencies: only the compiled output is needed.
COPY package.json ./
COPY --from=build /app/dist ./dist
USER node
EXPOSE 10000
CMD ["node", "dist/main.js"]
