# Stage 1: Base & Dependencies
FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
WORKDIR /app
COPY package.json ./
RUN pnpm install

# Stage 2: Development Server
FROM base AS development
COPY . .
EXPOSE 5173
CMD ["pnpm", "run", "dev"]

# Stage 3: Builder
FROM base AS build
COPY . .
RUN pnpm run build

# Stage 4: Production Server (Nginx)
FROM nginx:1.27-alpine AS production
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
