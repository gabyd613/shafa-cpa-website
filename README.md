# CPA Accounting Website

Marketing website for a CPA / accounting firm. Clients learn about the firm and book
consultations through an embedded [Calendly](https://calendly.com) scheduler. A contact
form sends messages to the firm via [Formspree](https://formspree.io).

This project shares the same template and hosting approach as the sibling
ImmigrationExamFinder project (Next.js App Router + Tailwind CSS v4, deployed on Vercel),
but has **no backend**: no database, no email/SMS services. Calendly and Formspree handle
those concerns.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) + Testing Library
- Hosted on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

All firm-specific branding (name, tagline, contact details, social links) lives in one
place: [`src/lib/site.ts`](src/lib/site.ts). Update it there.

Runtime configuration comes from environment variables (see [`.env.example`](.env.example)):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata. |
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly event URL for the inline scheduler on `/schedule`. |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree endpoint the contact form posts to. |

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run test` - run the test suite once
- `npm run test:watch` - run tests in watch mode
- `npm run lint` - run ESLint

## Deployment

Deploy on Vercel as a separate project from ImmigrationExamFinder:

1. Push this folder to its own Git repository.
2. Import the repo into Vercel as a new project.
3. Add the custom domain in Vercel and point DNS at it.
4. Set the environment variables above in the Vercel project settings.
