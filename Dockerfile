FROM nginx:1.27-alpine

# Patch base packages and install curl for Coolify / Docker HTTP healthchecks
RUN apk upgrade --no-cache && apk add --no-cache curl

COPY nginx.conf /etc/nginx/conf.d/default.conf

WORKDIR /usr/share/nginx/html
COPY index.html page.html 404.html robots.txt sitemap.xml site.webmanifest ./
COPY assets ./assets
COPY rendered-topics ./rendered-topics

# Enforce read-only permissions on served static files
RUN chmod -R a+rX,go-w /usr/share/nginx/html

EXPOSE 80 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -fsS http://127.0.0.1:80/health >/dev/null && curl -fsS http://127.0.0.1:3000/health >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
