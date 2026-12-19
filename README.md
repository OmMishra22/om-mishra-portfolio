# Om Mishra: portfolio

Vite 5 + React 18 + TypeScript. Two routes: the home page and the SecurePay Core case study (`/projects/securepay-core`). One Vercel serverless function (`api/contact.ts`) powers the contact form.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:5173  (the contact form shows an honest error here: no /api)
npm run build        # type-check + production build into dist/
npm run preview      # serves dist/ on http://localhost:4173
```

To test the contact form end to end locally, use the Vercel CLI, which serves `/api` too:

```bash
cp .env.example .env.local   # then fill in the two values below
npx vercel dev
```

## Contact form setup (needs you)

The form posts to `/api/contact`, which sends the message to your inbox through [Resend](https://resend.com). The API key lives only in server-side environment variables. It is never in the frontend bundle, and submissions are not stored.

1. Create a Resend account and an API key.
2. In Vercel, **Project → Settings → Environment Variables**, add:
   - `RESEND_API_KEY`: your Resend key
   - `CONTACT_TO_EMAIL`: the inbox that should receive messages
   - `CONTACT_FROM_EMAIL` (optional): a sender on a domain you verified in Resend
3. Redeploy.

**Domain dependency.** Without a verified domain, Resend only lets you send from `onboarding@resend.dev`, and only to the email address you signed up to Resend with. That is enough for a working form if `CONTACT_TO_EMAIL` is that same address. To use your own From address, verify a domain in Resend (DNS records) and set `CONTACT_FROM_EMAIL`.

What the function does: same-origin check, server-side validation and sanitising, a hidden honeypot field, a minimum fill time, Reply-To set to the sender, a timestamp in the email, an idempotency key so a retry cannot send twice, and a 10 second provider timeout. The form shows success only when Resend accepts the message. Otherwise it shows an error with a direct email link.

**Rate limiting is best effort.** The in-memory limit (4 per 15 minutes per IP) is per serverless instance, so it slows casual abuse but is not a guarantee. For a hard limit, turn on Vercel WAF rate limiting or use a shared store.

## Deploy on Vercel

1. Push this folder to a GitHub repo and import it in Vercel (framework preset: Vite).
2. Add the environment variables above.
3. Set your real domain everywhere it is needed:

   ```bash
   npm run set-domain -- https://your-domain.com
   ```

   This replaces the `https://YOUR-DOMAIN.example` placeholder in `index.html` (canonical, Open Graph, JSON-LD), `public/sitemap.xml`, `public/robots.txt` and `src/data/profile.ts`.
4. `vercel.json` already rewrites unknown paths to `index.html` (without touching `/api`) and adds basic security headers.

## Where to edit things

| What | File |
| --- | --- |
| Name, links, hero text, siteUrl | `src/data/profile.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Project cards | `src/data/projects.ts` |
| SecurePay case-study content | `src/data/securepay.ts` |
| Resume file | `public/documents/Om-Mishra-Resume.pdf` |
| Share image (1200x630) | `public/og-image.png` |
| Fonts | `src/main.tsx` (self-hosted via Fontsource: Newsreader, IBM Plex Sans, IBM Plex Mono) |

## How the SecurePay numbers were counted

Verified against the `securepay-core` repository, not estimated.

- **REST endpoints: 69.** Every `@GetMapping`, `@PostMapping`, `@PutMapping` and similar on a `@RestController` method, with the class-level prefix, counted once per route and HTTP method. Actuator endpoints and the static SPA are excluded. 54 are reachable through the nginx gateway allow-list and 15 are internal only.
  Per service: auth 17, user 16, payment 13, ledger 15, config 7, notification 1.
- **Services: 6** (auth, user, payment, ledger, config, notification), behind an nginx gateway, with a React SPA.
- **Backend tests: 180+.** 186 `@Test` / `@ParameterizedTest` annotations. **End-to-end tests: 15.**
- **ADRs: 30.**

If the repo changes, update `glance`, `endpointStats` and `services` in `src/data/securepay.ts`.

## Content rules I followed

- No invented metrics. The ~35% / ~25% / ~90% figures are quoted as "my resume reports".
- No client or employer details. OBiSCF appears only as a brief, generic mention.
- Simulator and API examples are labelled as mock or illustrative.
- The phone number from the resume is deliberately not shown on the site.

## Things to do yourself

1. Set the real domain (`npm run set-domain`).
2. Set up Resend and the environment variables.
3. **Edit the resume PDF.** The attached file still says "B.Tech, Civil Engineering", which I could not edit. Export a corrected PDF and replace `public/documents/Om-Mishra-Resume.pdf`.
4. Confirm the ~35% / ~25% / ~90% figures are ones you can explain in an interview.
5. Optional: add a Vercel WAF rate-limit rule on `/api/contact`.
