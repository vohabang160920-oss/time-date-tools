# Time & Date Tools

A free, static website with 12 time and date calculators/converters. Built with plain HTML/CSS/JS (no build step), so it can be deployed for free on Cloudflare Pages, Netlify, or GitHub Pages.

## Included tools
- Unix Timestamp Converter (`/tools/unix-timestamp-converter/`)
- Time Zone Converter (`/tools/time-zone-converter/`)
- Days Between Dates Calculator (`/tools/days-between-dates/`)
- Date Calculator (`/tools/date-calculator/`)
- Age Calculator (`/tools/age-calculator/`)
- Week Number Finder (`/tools/week-number-finder/`)
- Countdown to Date (`/tools/countdown-to-date/`)
- Time Duration Calculator (`/tools/time-duration-calculator/`)
- Business Days Calculator (`/tools/business-days-calculator/`)
- UTC to Local Time Converter (`/tools/utc-to-local-time/`)
- Hours to Minutes & Seconds Converter (`/tools/hours-to-minutes-seconds/`)
- 12/24 Hour Time Converter (`/tools/12-24-hour-converter/`)

## Project structure
```text
.
├── index.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── style.css
│   └── site.js
└── tools/
    └── <tool-slug>/index.html
```

## Run locally (free)
Because the site uses absolute paths like `/assets/style.css`, serve it with a local web server (not by double-clicking the HTML file).

Option A (Python):
```bash
python -m http.server 8000
```
Then open http://localhost:8000

Option B (Node, if installed):
```bash
npx serve .
```

## Deploy for free (recommended: Cloudflare Pages)
1. Create a GitHub repository and push this folder.
2. In Cloudflare Dashboard, go to **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
3. Select the repo.
4. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/` (or the repo root)
5. Deploy. You’ll get a free `*.pages.dev` URL with HTTPS.

Alternatives: Netlify (drag-and-drop or Git) or GitHub Pages (set source to the main branch root).

## Before you publish (important)
- Replace `contact@example.com` in `contact.html`, `privacy.html`, and `terms.html` with your real contact email.
- Replace `https://example.com` in `robots.txt` and `sitemap.xml` with your real domain (or your `*.pages.dev` URL).
- After you have a domain, add it in Google Search Console and submit `sitemap.xml`.
- Add analytics (optional) and review the Privacy Policy to match what you actually use.

## When you get traffic: add ads
- Apply for Google AdSense after the site has real content and some organic traffic.
- When approved, paste the AdSense script into the `<head>` and replace the "Ad space" placeholders.
- Update the Privacy Policy date/details if your ad/analytics setup changes.

## Notes
- All tool calculations run in the visitor's browser (no backend).
- This project is a starter template. Verify important results with official sources where needed.
