# Deploying to Hostinger (Node.js Web App / Business or Cloud plan)
1. hPanel → Websites → Add website → **Node.js Apps** → import from GitHub (`nkwochaprecious38-commits/VATPilot`) or upload a zip (exclude `node_modules`, `.next`).
2. Framework: Next.js. Node version 20 or 22. Build command: `npm install && npm run build`. Start command: `npm start` (listens on `$PORT`).
3. Add every variable from `.env.example` in the app's Environment Variables screen (set `NEXT_PUBLIC_SITE_URL` to your https domain). `NEXT_PUBLIC_*` values are inlined at build time, so set them BEFORE building.
4. Run `supabase/schema.sql` in Supabase; set Auth Site URL and Redirect URL (`https://DOMAIN/auth/callback`).
5. Add the Stripe webhook (`/api/stripe/webhook`) and set `STRIPE_WEBHOOK_SECRET`.
6. Enable SSL and point your domain. Also deployable on Vercel unchanged.
Shared (non-Node) Hostinger plans cannot run this app.
