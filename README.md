# offer-lens

Agent-only real estate offer management MVP.

Tech: Next.js (App Router) + TypeScript + Tailwind, Supabase (DB + Auth + Storage).

## Getting started

1) Upgrade Node to >= 18.18 (or 20.x recommended)
   - macOS (nvm): nvm install --lts && nvm use --lts

2) Copy envs
   - cp .env.local.example .env.local
   - Fill NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (dev only), Stripe keys if needed

3) Supabase setup
   - Create a new Supabase project
   - In the SQL editor, run supabase/schema.sql then supabase/policies.sql
   - Create a Storage bucket named "proofs" (private)

4) Run the app
   - npm run dev

5) Seed sample data (optional)
   - Ensure SUPABASE_SERVICE_ROLE_KEY is set
   - Install ts-node: npm i -D ts-node (Node >=18)
   - npm run seed

## Pages
- /login – email/password sign-in (Supabase Auth)
- /dashboard – overview + exports
- /submit-offer – form to create an offer
- /offer-details/[id] – detail view

## API routes
- GET/POST /api/offers – list or create your offers
- GET/PATCH/DELETE /api/offers/[id] – manage a specific offer
- GET /api/analytics – aggregated stats (anonymized)
- POST /api/upload – signed upload URL to Storage (bucket: proofs)
- POST /api/ai/estimate – rule-based acceptance likelihood stub

## Database
Tables: agents, offers. RLS ensures agents access only their data. A trigger inserts an agent row for each new auth user.

## Notes
- This is an MVP scaffold. Validate further, add proper error handling, and implement file uploads client-side using the signed URL.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
