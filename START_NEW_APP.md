# How to Start a New App from This Starter Kit

This document explains how to clone this starter kit each time you have a new SaaS idea.

---

## Step 1 — Copy the starter kit

**Option A: Clone from GitHub**
```bash
git clone https://github.com/YOUR_USERNAME/saas-starter-kit my-new-app
cd my-new-app
```

**Option B: Use GitHub's template feature**
- On GitHub, click **"Use this template"** → **"Create a new repository"**
- Name your new repo and clone it

---

## Step 2 — Disconnect from the starter kit's git history

```bash
# Remove the old git history so you start fresh
rm -rf .git
git init
git add .
git commit -m "Initial commit from saas-starter-kit"
```

---

## Step 3 — Create a new Supabase project

1. [Supabase Dashboard](https://supabase.com/dashboard) → **New project**
2. Name it after your new app
3. Run `supabase/migrations/001_initial_schema.sql` in the SQL Editor
4. Copy the new project's URL and keys into `.env.local`

---

## Step 4 — Create a new Stripe product

1. Stripe Dashboard (Test mode) → **Products** → **Add product**
2. Set a name and price for your new app's subscription
3. Copy the new Price ID into `.env.local` as `STRIPE_PRICE_ID`

---

## Step 5 — Create a new Vercel project

1. Push your new repo to GitHub
2. Vercel → **Add New Project** → import the new repo
3. Set environment variables for the new project

---

## Step 6 — Customise the app

The main things to change for each new app:

| File | What to change |
|---|---|
| `src/app/layout.tsx` | App name, description |
| `src/app/(marketing)/page.tsx` | Landing page copy and features |
| `src/app/(marketing)/pricing/page.tsx` | Plan names, prices, features |
| `src/components/layout/Navbar.tsx` | Brand name |
| `src/components/layout/Sidebar.tsx` | Brand name, nav items |
| `src/app/globals.css` | `--accent` color for your brand |
| `package.json` | `"name"` field |

---

## Step 7 — Build your feature

Everything else (auth, billing, dashboard, protected routes) is already working. Just build the part that makes your app unique.

---

## Checklist for each new app

- [ ] New Supabase project created and migration run
- [ ] Google OAuth configured for new project
- [ ] New Stripe product + price created
- [ ] `.env.local` filled in with new keys
- [ ] Vercel project created and env vars set
- [ ] Stripe webhook endpoint added pointing at new Vercel URL
- [ ] Supabase redirect URLs updated with new Vercel URL
- [ ] Landing page copy updated
- [ ] App name updated throughout
