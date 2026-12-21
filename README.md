# Evotrone Website (2027 edition)

The new evotrone.com: an interactive single-page site with all content from the old site (Home → SaaS System Projects), plus:

- **Evo the Chibi Wolf**: a site pet that follows the cursor with its eyes, wanders, sleeps when idle, gives tips on every page, reacts to scans, and opens a helper menu (scan, hacker check, pricing, talk to a human, follow me, tricks).
- **Automation Scanner** (`#/scan`): reads a visitor's homepage, detects industry, CMS, forms, CRM, chat, booking, store, analytics, socials, etc., and builds an automation plan with hours saved per week, a ₱ savings estimate and a recommended package.
- **Hacker Risk Scanner** (`#/scan/security`): passive outside-in check (HTTPS, certificate expiry, TLS version, HTTP→HTTPS redirect, security headers, exposed server/CMS/plugin versions, outdated jQuery, mixed content, insecure forms, cookie flags, firewall/CDN), then a 0–100 score, grade, risk level and fixes.
- Command palette (Ctrl/⌘ + K), particle background, 3D tilt cards, magnetic buttons, scroll reveals.

## Run locally

```bash
npm start        # or: node server.js
# open http://localhost:5173
```

Node 18+ and no dependencies are required.

## Project layout

| Path | What it is |
|---|---|
| `index.html` | Page shell (header, footer, palette) |
| `css/styles.css` | All styles |
| `js/data.js` | **All website text, prices, clients and SaaS systems.** Edit content here. |
| `js/app.js` | Router, pages, animations |
| `js/scanner.js` | Scanner UI + automation recommendation engine |
| `js/wolf.js` | Evo the wolf |
| `lib/scan-core.js` | Scan engine (fetch + analysis, SSRF-protected) |
| `api/scan.js` | `/api/scan` endpoint (works on Vercel as a serverless function) |
| `server.js` | Zero-dependency Node server for local/VPS hosting |

## Deploying

The scanners need the small backend (`/api/scan`), because a browser page cannot read other websites directly.

- **Vercel**: import the repo. `index.html` is served statically and `api/scan.js` becomes the serverless function automatically.
- **VPS / Hostinger VPS / Render / Railway**: run `npm start` (set `PORT` if needed).
- **Static-only hosting**: the site works, but the automation scanner falls back to an industry-based plan and the hacker-risk scanner shows a “request a manual audit” message.

## Notes

- Pricing “Activate Now” buttons link to the existing checkout pages on the current evotrone.com store. Update `brand.store` / `path` in `js/data.js` if checkout moves.
- The contact form opens the visitor's email app addressed to evotroneautomation@gmail.com. Connect it to a form service or CRM webhook for fully automatic lead capture.
- The scanner is passive: one GET for the homepage and one for the HTTP redirect check. It blocks private and internal addresses and rate-limits each IP to 12 scans per 10 minutes.

## Photos

`assets/img/` holds 163 photos carried over from the old evotrone.com (services, solutions, pricing packages, clients, projects and SaaS systems), converted to WebP. `js/images.js` lists them for the pages. To re-download after changing the old site, run `node tools/grab-images.js .` and then regenerate `js/images.js` from `assets/img/manifest.json`. Animated GIFs from the old site were left out because they appear to be third-party animations.
