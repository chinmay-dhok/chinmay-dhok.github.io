# Chinmay Dhok — Personal Portfolio

Source code for my personal portfolio hosted on **Cloudflare Pages** at [chinmaydhok.com](https://chinmaydhok.com/), featuring a custom Zero-Trust architecture showcase, modular vanilla CSS/JS, and hardened HTTP security headers.

## Architecture & Deployment

- **Hosting**: Cloudflare Pages ([https://chinmaydhok.com/](https://chinmaydhok.com/))
- **Stack**: Zero-framework HTML, modular Material 3 CSS (`portfolio.css`, `shared-page.css`), ES6 JavaScript (`portfolio.js`, `shared-page.js`), and a PWA Service Worker (`service-worker.js`)
- **Security**: Custom `_headers` and `functions/_middleware.js` enforce HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Resource-Policy: same-origin`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and strict Content Security Policy (CSP) with `script-src 'self'` and `img-src 'self' data:`. Every HTML page has zero inline `<script>` tags, zero inline event handlers, zero external image CDNs, and `rel="noopener noreferrer"` on all external `target="_blank"` links.

## Repository Structure

- `index.html` — Main portfolio landing page (4-pillar security radar console, compact click-to-expand projects directory, side-by-side Osmos/MAQ cards, interactive donut-filtered credentials, compact documents bar, `⌘K` command palette)
- `portfolio.css` / `portfolio.js` — Main portfolio Material 3 dark-default & light-theme design system and 120Hz smooth-scroll interactivity
- `shared-page.css` / `shared-page.js` — Shared Material 3 stylesheet and zero-inline-JS script powering all internal pages (theme sync, capsule navbar, mobile drawer, compact directories, expanders, clipboard copy buttons, SW registration)
- `functions/_middleware.js` & `functions/api/secbot.js` — Cloudflare Pages edge security middleware (canonical 301, non-public path blocking) and `/api/secbot` guarded Gemini relay
- `strategic-playbook.html` — 4-Pillar Security & Enterprise AI Strategy Playbook sub-page
- `job-prep.html` / `job-prep.css` / `job-prep.js` — Job Prep & Role Intelligence Studio (DKIM/DNS vendor detection + JD gap analyzer)
- `gemini-spark.html` & `sparks/` — Gemini Tasks & Scheduled Agents (8 workflow blueprints in a compact 2-column grid with self-hosted icons)
- `cover-letter.html` — Interactive cover letter & print-ready sheet
- `parents.html` — Marathi + English family portfolio overview
- `privacy.html` & `security.html` — Native Material 3 Privacy Policy & Responsible Disclosure pages (plus RFC 9116 `/.well-known/security.txt`)
- `secbot.css`, `secbot.js` & `secbot-feed.json` — Aegis SecBot v5.0 animated portfolio agent (Secret Manager-backed Gemini Live mode with ₹100/day IST guard, JD Fit check, live threat/AI radar & quiz) across all pages
- `service-worker.js` — App Shell + Network-First Service Worker (`chinmay-portfolio-v*`) covering all HTML pages
- `manifest.json` & `icons/` — PWA web manifest, app icons, and screenshots
- `robots.txt` & `sitemap.xml` — Search engine crawling and sitemap for `https://chinmaydhok.com/`
- `server.js` & `package.json` — Zero-dependency Node.js 22 server with keyless Secret Manager integration, hardened headers, gzip compression, and `/healthz`
- `.github/workflows/security-ci.yml` & `.github/workflows/e2e-smoke.yml` — Automated JS/MJS syntax, strict CSP & zero-external-image hygiene, server VAPT probes, Playwright smoke suite, Trivy scan, and Gitleaks secret scan
- `Chinmay_Dhok_Resume_2026.pdf` & `Chinmay_Dhok_Cover_Letter.pdf` — Current PDF documents
- `archived/` — Previous classic resume PDFs
- `_headers` — Cloudflare Pages HTTP security header configuration

## Deployment

- **Cloudflare Pages**: Pushes to `main` build and publish to [https://chinmaydhok.com/](https://chinmaydhok.com/) (SSL/TLS **Full (strict)**, **Always Use HTTPS** enabled).
- **Google Cloud Run**: Runs directly from `server.js` (`nodejs22`, `--no-build`) with identical hardened security headers and gzip compression.

### Live Ecosystem (Cloudflare Pages)

| App | Live URL | Source Repo |
| :--- | :--- | :--- |
| **Portfolio & Subpages** | [https://chinmaydhok.com/](https://chinmaydhok.com/) (`www.chinmaydhok.com` 301-redirects) | `chinmay-dhok/chinmay-dhok.github.io` |
| **CyberSkills Academy** | [https://learning.chinmaydhok.com/](https://learning.chinmaydhok.com/) | `chinmay-dhok/learning` |
| **Risk & Claims Medallion Platform** | [https://learning.chinmaydhok.com/data-engineering/](https://learning.chinmaydhok.com/data-engineering/) | `chinmay-dhok/learning` (`data-engineering/`) · `bootcamp.chinmaydhok.com` 301 redirects here |
| **Strategic Playbook** | [https://chinmaydhok.com/strategic-playbook](https://chinmaydhok.com/strategic-playbook) | `chinmay-dhok/chinmay-dhok.github.io` |
