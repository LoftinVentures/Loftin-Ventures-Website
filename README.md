# JAY L²

The digital headquarters for JAY L²: a 12-week home workout plan for dads (`/`), plus private coaching (`/coaching`, `/apply`).

## Local development

Requirements: Node.js 20.9 or newer and npm 10 or newer.

```bash
npm install
npm run dev
```

The production build is verified with:

```bash
npm run check
```

## The plan offer

The name, price and checkout link live in `plan` in `lib/site.ts`. While `checkoutUrl` is `null`, the buy buttons open a launch-list email instead. Set it to the checkout page URL to start selling, and update the privacy page at the same time.

## Deployment

`vercel.json` sets the framework to Next.js, because the Vercel projects have no framework preset and otherwise return 404 for every page. The site is designed for Vercel and uses the Next.js App Router. The production domain is `https://www.loftinventures.com` until the JAY L² domain migration is complete.

Pushing to the connected production branch should trigger a Vercel deployment. Confirm the branch and domain mappings in Vercel before merging.

## Environment

Phase 1 has no required environment variables. Future CRM, checkout, scheduling, and product analytics integrations must be configured with server-side environment variables; never commit secrets.

## Beat Your Guess demo

`/play` is a standalone push-up game (`public/play.html`, `public/play/counter.js`). It is not linked from the site and is marked noindex. The front camera counts reps on the phone itself; no video is stored or sent. `next.config.ts` allows the camera on that one path only.
