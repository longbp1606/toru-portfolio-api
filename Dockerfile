# Build with Yarn
FROM node:20 AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY . .
RUN bun build

FROM node:20 AS runner
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY --from=builder /app/dist ./
CMD ["node", "main"]