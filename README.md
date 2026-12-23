# Chinmay Dhok — Personal Portfolio

Source code for my personal portfolio hosted on **Cloudflare Pages** at [chinmaydhok.pages.dev](https://chinmaydhok.pages.dev/), featuring a custom Zero-Trust architecture showcase, modular vanilla CSS/JS, and hardened HTTP security headers.

## Architecture & Deployment

- **Hosting**: Cloudflare Pages ([https://chinmaydhok.pages.dev/](https://chinmaydhok.pages.dev/))
- **Stack**: Zero-framework HTML, modular CSS (`portfolio.css`), ES6 JavaScript (`portfolio.js`), and a PWA Service Worker (`service-worker.js`)
- **Security**: Custom `_headers` enforces HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and Content Security Policy (CSP). All external `target="_blank"` links include `rel="noopener noreferrer"`.
  - *Note*: `index.html` and `strategic-playbook.html` load external scripts with zero inline `<script>` tags. `script-src 'unsafe-inline'` remains temporarily enabled globally in `_headers` only because secondary HTML pages (`cover-letter.html`, `gemini-spark.html`, `parents.html`, and `sparks/*.html`) still contain inline scripts.

## Repository Structure

- `index.html` — Main portfolio landing page (Zero-Trust orbit SVG, metric count-ups, capability tabs, filterable project showcase, Microsoft certifications accordion, documents hub)
- `portfolio.css` — Modular dark-default & light-theme design system and responsive layout styles
- `portfolio.js` — Client-side interactivity (theme toggle, orbit selection + parallax, count-ups, accessible tabs, project filters + hover tilt, accordion, PWA/SW lifecycle)
- `strategic-playbook.html` / `strategic-playbook.css` / `strategic-playbook.js` — AI Strategy & Value Playbook sub-page
- `gemini-spark.html` & `sparks/` — Gemini Spark personal AI workflow library and individual workflow pages
- `cover-letter.html` — Interactive cover letter page
- `parents.html` — Standalone family guide page
- `service-worker.js` — App Shell + Network-First Service Worker (`chinmay-portfolio-v10`)
- `manifest.json` & `icons/` — PWA web manifest, app icons, and screenshots
- `Chinmay_Dhok_Resume_2026.pdf` & `Chinmay_Dhok_Cover_Letter.pdf` — Current PDF documents
- `archived/` — Previous classic resume PDFs
- `_headers` — Cloudflare Pages HTTP security header configuration

## Deployment

Deployments are automated via Cloudflare Pages. Pushing changes to `main` builds and publishes updates to [https://chinmaydhok.pages.dev/](https://chinmaydhok.pages.dev/).
