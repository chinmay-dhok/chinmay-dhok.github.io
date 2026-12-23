# Chinmay Dhok — Personal Portfolio

Source code for my personal portfolio hosted on **Cloudflare Pages** at [chinmaydhok.pages.dev](https://chinmaydhok.pages.dev/), featuring a custom Zero-Trust architecture showcase, modular vanilla CSS/JS, and hardened HTTP security headers.

## Architecture & Deployment

- **Hosting**: Cloudflare Pages ([https://chinmaydhok.pages.dev/](https://chinmaydhok.pages.dev/))
- **Stack**: Zero-framework HTML, modular Material 3 CSS (`portfolio.css`, `shared-page.css`), ES6 JavaScript (`portfolio.js`, `shared-page.js`), and a PWA Service Worker (`service-worker.js`)
- **Security**: Custom `_headers` enforces HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and strict Content Security Policy (CSP) with `script-src 'self'`. Every HTML page has zero inline `<script>` tags and zero inline event handlers, and all external `target="_blank"` links include `rel="noopener noreferrer"`.

## Repository Structure

- `index.html` — Main portfolio landing page (4-pillar security radar console with SVG badges, metric count-ups, capability tabs, filterable project showcase, Microsoft certifications accordion, documents hub, `⌘K` command palette)
- `portfolio.css` / `portfolio.js` — Main portfolio Material 3 dark-default & light-theme design system and interactivity
- `shared-page.css` / `shared-page.js` — Shared Material 3 stylesheet and zero-inline-JS script powering all 9 internal pages (theme sync, mobile drawer, scroll reveals, clipboard copy buttons, SW registration)
- `strategic-playbook.html` — Strategic IT & Cloud Security Playbook sub-page
- `gemini-spark.html` & `sparks/` — Gemini Tasks & Scheduled Agents (formerly Spark) workflow library and individual workflow blueprints
- `cover-letter.html` — Interactive cover letter & print-ready sheet
- `parents.html` — Marathi + English family portfolio overview
- `service-worker.js` — App Shell + Network-First Service Worker (`chinmay-portfolio-v12`)
- `manifest.json` & `icons/` — PWA web manifest, app icons, and screenshots
- `Chinmay_Dhok_Resume_2026.pdf` & `Chinmay_Dhok_Cover_Letter.pdf` — Current PDF documents
- `archived/` — Previous classic resume PDFs
- `_headers` — Cloudflare Pages HTTP security header configuration

## Deployment

Deployments are automated via Cloudflare Pages. Pushing changes to `main` builds and publishes updates to [https://chinmaydhok.pages.dev/](https://chinmaydhok.pages.dev/).
