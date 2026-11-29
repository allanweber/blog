# Backup deploy option for Dokploy. Cloudflare Pages does not use this file.
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
# Build-time variables (PUBLIC_* values are put into the HTML at build time)
ARG PUBLIC_UMAMI_SRC
ARG PUBLIC_UMAMI_WEBSITE_ID
ARG PUBLIC_BUTTONDOWN_USERNAME
ARG PUBLIC_GISCUS_REPO
ARG PUBLIC_GISCUS_REPO_ID
ARG PUBLIC_GISCUS_CATEGORY
ARG PUBLIC_GISCUS_CATEGORY_ID
RUN pnpm run build

FROM nginx:mainline-alpine-slim AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
