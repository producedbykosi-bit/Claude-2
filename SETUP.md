# Setup Guide

Complete step-by-step setup for the SaaS Starter Kit.

---

## 1. Supabase setup

### 1a. Run the database migration

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select the **"Claude"** project
3. Click **SQL Editor** in the left sidebar
4. Open `supabase/migrations/001_initial_schema.sql` from this project
5. Paste the entire file contents and click **Run**
6. Confirm you see `profiles`, `customers`, and `subscriptions` in Table Editor

### 1b. Enable Google OAuth

1. In Supabase Dashboard → **Authentication** → **Providers**
2. Find **Google** and toggle it on
3. You need a Google OAuth Client ID and Secret:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a project → APIs & Services → Credentials → Create OAuth Client ID
   - Application type: **Web application**
   - Authorized redirect URI: `https://yzfpwyopwyfjayshxndi.supabase.co/auth/v1/callback`
4. Paste the Client ID and Secret into Supabase and save

### 1c. Get your API keys

1. Supabase Dashboard → **Project Settings** → **API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role / secret key** → `SUPABASE_SERVICE_ROLE_KEY`

---

## 2. Stripe setup

### 2a. Create a product and price

1. Go to [Stripe Dashboard](https://dashboard.stripe.com) (make sure you are in **Test mode**)
2. **Products** → **Add product**
3. Give it a name (e.g. "Pro Plan"), set the price (e.g. $19/month, recurring)
4. After saving, copy the **Price ID** (starts with `price_`) → `STRIPE_PRICE_ID`

### 2b. Get your API keys

1. Stripe Dashboard → **Developers** → **API Keys**
2. Copy:
   - **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - **Secret key** → `STRIPE_SECRET_KEY`

### 2c. Set up a webhook endpoint

> Do this after you have a Vercel deployment URL (Step 4).

1. Stripe Dashboard → **Developers** → **Webhooks** → **Add endpoint**
2. URL: `https://your-app.vercel.app/api/stripe/webhook`
3. Events to listen for:
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy the **Signing secret** → `STRIPE_WEBHOOK_SECRET`

### 2d. Enable the Customer Portal

1. Stripe Dashboard → **Settings** → **Billing** → **Customer portal**
2. Enable it and configure what customers can do (cancel, update payment method, etc.)

---

## 3. Local development

```bash
# Copy the example env file
cp .env.example .env.local

# Fill in ALL values in .env.local

# Install dependencies
npm install

# Start the dev server
npm run dev
# → Open http://localhost:3000
```

For local Stripe webhook testing:
```bash
# Install Stripe CLI, then:
stripe listen --forward-to localhost:3000/api/stripe/webhook
```
The CLI will print a webhook signing secret for local use — put that in `.env.local` as `STRIPE_WEBHOOK_SECRET`.

---

## 4. Vercel deployment

### 4a. Connect GitHub to Vercel

1. Push this project to a GitHub repo
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. **Add New Project** → import your GitHub repo
4. Select the **"claude-1"** project or create a new one linked to your repo

### 4b. Set environment variables in Vercel

1. Vercel project → **Settings** → **Environment Variables**
2. Add every variable from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `STRIPE_PRICE_ID`
   - `NEXT_PUBLIC_APP_URL` (set to your Vercel URL, e.g. `https://your-app.vercel.app`)

### 4c. Add Vercel URL to Supabase allowed redirects

1. Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add to **Redirect URLs**: `https://your-app.vercel.app/auth/callback`
3. Update **Site URL** to your Vercel URL

### 4d. Auto-deploy

Once connected, every push to `main` will trigger an automatic Vercel deployment.
