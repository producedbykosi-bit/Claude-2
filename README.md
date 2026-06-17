# SaaS Starter Kit

A clean, production-ready foundation for launching SaaS products fast.

## What's included

| Category | Details |
|---|---|
| **Framework** | Next.js 15, TypeScript, App Router |
| **Auth** | Supabase Auth — email/password + Google OAuth |
| **Database** | Supabase Postgres with profiles, customers, subscriptions tables |
| **Billing** | Stripe subscriptions — checkout, customer portal, webhook |
| **Deployment** | Vercel-ready, auto-deploy from GitHub |
| **UI** | Clean dark design system, no external component library |

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/pricing` | Pricing plans |
| `/login` | Sign in (email + Google) |
| `/signup` | Create account (email + Google) |
| `/dashboard` | Protected dashboard home |
| `/account` | Profile + subscription management |
| `/api/stripe/checkout` | POST — creates Stripe checkout session |
| `/api/stripe/portal` | POST — opens Stripe customer portal |
| `/api/stripe/webhook` | POST — receives Stripe events |
| `/auth/callback` | OAuth redirect handler |

## Quick start

```bash
# 1. Clone
git clone <your-repo-url>
cd saas-starter-kit

# 2. Install
npm install

# 3. Configure environment
cp .env.example .env.local
# Fill in all values in .env.local

# 4. Run database migration
# Paste supabase/migrations/001_initial_schema.sql into Supabase SQL Editor

# 5. Start dev server
npm run dev
```

See [SETUP.md](./SETUP.md) for full step-by-step instructions.

## Project structure

```
src/
  app/
    (marketing)/        # Public pages — landing, pricing
    (auth)/             # Login, signup, auth callback
    (dashboard)/        # Protected pages — dashboard, account
    api/stripe/         # Stripe API routes
  components/layout/    # Navbar, Sidebar
  lib/
    supabase/           # Supabase client (browser + server + middleware)
    stripe.ts           # Stripe server client
  middleware.ts         # Route protection
  types/database.ts     # TypeScript types for DB rows
supabase/migrations/    # SQL migration files
```
