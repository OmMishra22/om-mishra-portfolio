# Om Mishra: Software Engineering Portfolio

React + TypeScript + Vite + Framer Motion + Lucide. Frontend only; no backend or database.

**Routes:** `/` (Home, About, Experience, Projects, Expertise, Resume, Notes, Contact) and `/projects/securepay-core` (full case study, rebuilt from the project's GitHub repository). `/projects/obiscf` redirects to `/#projects`.

## Run locally

Prerequisites: Node.js 18+ (built on 22), npm.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Where to edit things

| What | Where |
| --- | --- |
| Name, links, email, hero copy, timeline | `src/data/profile.ts` |
| Experience bullets | `src/data/experience.ts` |
| Skills (8 categories, tagged work / project / familiar) | `src/data/skills.ts` |
| Project card, the short OBiSCF mention, Digital Campus | `src/data/projects.ts` |
| SecurePay case study (services, simulator, saga, ledger, security, API, run steps, challenges) | `src/data/securepay.ts` |
| Hero architecture visual | `src/components/architecture/MiniArchitecture.tsx` |
| Full architecture diagram | `src/components/architecture/ServiceDiagram.tsx` |
| Colours, spacing, theme | `src/styles/global.css` (`:root` tokens at the top, upgrades at the bottom) |

### SecurePay content source
Everything in `src/data/securepay.ts` was written from the repository (README, ARCHITECTURE_DECISIONS, SECURITY_REVIEW, PROJECT_PROGRESS, migrations, code and the e2e suite). Counts (6 services, 8 saga states, 30 ADRs, 15 e2e tests, 180+ backend test methods) are from the repo. If the repo changes, update the numbers in the `glance` and `quality` arrays. The simulator is a scripted demo of documented behaviour and is labelled "mock data".

### Resume
`public/documents/Om-Mishra-Resume.pdf` powers **Preview** (modal viewer: scroll, zoom, Esc to close) and **Download**. `pdfjs-dist` is lazy-loaded only when the preview opens. **Your resume still says "four services" and "15+ REST APIs"; update it to match the six-service platform and replace the PDF.**

## Placeholders needing your input

1. **Domain**: replace `YOUR-DOMAIN.example` in `index.html`, `public/sitemap.xml`, `public/robots.txt`, `src/data/profile.ts`.
2. **Social preview**: `public/og-image.svg` is a placeholder; export a 1200x630 PNG and update the `og:image` tag.
3. **Resume figures** (about 35% and 25%) come from your resume; remove from `src/data/experience.ts` if you cannot defend them.
4. **Fonts** load from Google Fonts; self-host if you need to avoid a third-party request.

## Deploy

Static single-page app; route-fallback files are included.

- **Vercel:** import the GitHub repo; build `npm run build`, output `dist`; `vercel.json` handles rewrites.
- **Netlify:** build `npm run build`, publish `dist`; `public/_redirects` handles fallback.
- **Cloudflare Pages:** same build and output; `_redirects` is supported.
- **VPS (Nginx):** serve `dist/` with `try_files $uri /index.html;` and Certbot for HTTPS.

## Content rules followed

No invented metrics. The office project (OBiSCF) appears only as a short, generic professional mention with no client or implementation detail. SecurePay Core is labelled as an independent portfolio and learning project; the case study states what is not claimed (no PCI DSS or certification, no independent audit, no real payment network, no Kubernetes or cloud deployment) and lists the repository's own known open items. No profile photos are used.
