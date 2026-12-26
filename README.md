# Om Mishra — Portfolio

Personal engineering portfolio built with Vite 5, React 18, and TypeScript. Features a focused single-page overview, an interactive case study for [SecurePay Core](https://github.com/OmMishra22/securepay-core) (`/projects/securepay-core`), an in-browser PDF resume viewer, and a Vercel serverless contact endpoint (`api/contact.ts`).

**Live site:** https://om-mishra-portfolio-two.vercel.app

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
npm run typecheck    # TypeScript check
npm run build        # type-check + production build into dist/
npm run preview      # serve dist/ on http://localhost:4173
```

To test `/api/contact` locally, use the Vercel CLI with `.env.local` (see `.env.example`):

```bash
cp .env.example .env.local
npx vercel dev
```

## Contact form configuration

`api/contact.ts` validates submissions server-side (same-origin check, honeypot, minimum fill time, best-effort per-IP rate limiting, idempotency key) and delivers messages via [Resend](https://resend.com). Set these environment variables in Vercel:

- `RESEND_API_KEY` — Resend API key
- `CONTACT_TO_EMAIL` — Destination inbox
- `CONTACT_FROM_EMAIL` *(optional)* — Verified sender address (defaults to `onboarding@resend.dev`)

## Project structure

| Area | Path |
| --- | --- |
| Profile & links | `src/data/profile.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |
| SecurePay Core case study | `src/data/securepay.ts` |
| Resume PDF | `public/documents/Om-Mishra-Resume.pdf` |
| Contact serverless function | `api/contact.ts` |

## Updating the domain

If moving to a custom domain, run:

```bash
npm run set-domain -- https://your-domain.com
```

This updates `index.html`, `public/sitemap.xml`, `public/robots.txt`, and `src/data/profile.ts`.
