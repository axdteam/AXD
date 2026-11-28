# AXD Enterprise Solutions (AgentX Dynamics)

Official website for **AXD Enterprise Solutions** (**AgentX Dynamics**) — practical AI agents, intelligent workflow automation, software engineering, Cloud & DevOps, Data & Analytics, and the **AgentX** platform ([www.agentx.lt](https://www.agentx.lt)).

- **Live Website**: [https://axd.ltd](https://axd.ltd)
- **Contact**: `info@axd.ltd` / `support@axd.ltd`
- **Office**: VTZ Building, Above Vishal Mart, Visakhapatnam

## Structure

- [index.html](index.html) — Main landing page (hero video showcase, client partners, About AXD, delivery metrics, services, 12 industry solution cards, careers, Why AXD FAQ, testimonials carousel, and contact form).
- [page.html](page.html) & [assets/js/pages.js](assets/js/pages.js) — Dynamic solutions directory and 35 dedicated topic pages (`?topic=<slug>`) with Schema.org JSON-LD metadata and canonical URL management.
- [404.html](404.html) — Branded `noindex, follow` fallback page.
- [assets/css/main.css](assets/css/main.css) & [assets/js/main.js](assets/js/main.js) — Responsive styles, navigation/dropdowns, safe hash scrolling, AOS/PureCounter/Swiper initialization, and client-side form handling.
- [robots.txt](robots.txt), [sitemap.xml](sitemap.xml), [site.webmanifest](site.webmanifest) — Search engine crawling, sitemap covering all 37 URLs, and web app manifest.
- [Dockerfile](Dockerfile), [nginx.conf](nginx.conf), [.dockerignore](.dockerignore) — Hardened `nginx:1.27-alpine` container configuration.

## Deployment

### Docker / Coolify

Build and run the hardened Nginx container (listens on ports `80` and `3000` with `/health` and `/healthz` healthchecks and security headers):

```sh
docker build -t axd-website .
docker run -d -p 80:80 -p 3000:3000 axd-website
```

### Static Hosting (Cloudflare Pages / GitHub Pages)

- **Build command**: _(none — leave blank)_
- **Output directory**: `.` (root directory, includes `.nojekyll`)

## License

Licensed under the terms in [LICENSE](LICENSE).
