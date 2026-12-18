# Build the static site
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve it with nginx. Files in /etc/nginx/templates are filled in from
# environment variables at start-up (VOICE_BASE_URL and VOICE_API_KEY come
# from .env through docker-compose.yml).
FROM nginx:1.27-alpine
ENV NGINX_ENVSUBST_OUTPUT_DIR=/etc/nginx
COPY nginx.conf.template /etc/nginx/templates/conf.d/default.conf.template
COPY voice-api-proxy.conf.template /etc/nginx/templates/voice-api-proxy.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
