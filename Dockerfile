FROM node:22-alpine AS builder
WORKDIR /site
RUN npm install -g pnpm@11.15.1
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build

FROM caddy:alpine
COPY --from=builder /site/dist /usr/share/caddy
COPY Caddyfile /etc/caddy/Caddyfile
