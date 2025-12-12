# 🎯 Quick Start Checklist

Follow these steps to get your app running:

## ✅ Step 1: Install Dependencies
```bash
npm install
```

## ✅ Step 2: Set Up Clerk (5 minutes)

1. **Create account:** Go to [clerk.com](https://clerk.com) → Sign up (free)
2. **Create application:** Click "Add application" → Name it "Small Giants"
3. **Get API keys:** 
   - Go to "API Keys" in sidebar
   - Copy "Publishable key" and "Secret key"
4. **Add to .env.local:**
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

## ✅ Step 3: Set Up Convex (3 minutes)

1. **Install Convex CLI:**
```bash
npm install -g convex
```

2. **Initialize Convex:**
```bash
npx convex dev
```
   - This opens your browser
   - Create account or login
   - It automatically adds `CONVEX_DEPLOYMENT` to `.env.local`

3. **Keep the terminal running** (it syncs your database schema)

## ✅ Step 4: Configure Clerk + Convex Integration (2 minutes)

### A. Get Clerk Issuer URL
1. In Clerk Dashboard → "JWT Templates" → "Convex"
2. Copy the "Issuer" URL (looks like: `https://your-app.clerk.accounts.dev`)
3. Add to `.env.local`:
```env
CLERK_ISSUER_URL=https://your-app.clerk.accounts.dev
```

### B. Add to Convex Dashboard
1. Go to [dashboard.convex.dev](https://dashboard.convex.dev)
2. Select your project
3. Go to "Settings" → "Environment Variables"
4. Add: `CLERK_ISSUER_URL` = (paste the issuer URL from above)

### C. Enable Clerk Auth in Convex
1. Still in Convex Dashboard → "Settings" → "URL & Deploy Key"
2. Copy your deployment URL (e.g., `https://abc123.convex.cloud`)
3. In Clerk Dashboard → "Webhooks" → "Add Endpoint"
4. Paste: `https://YOUR-CONVEX-URL.convex.site/clerk-webhook`
5. Subscribe to: `user.created` and `user.updated`
6. Copy the "Signing Secret" → Add to `.env.local`:
```env
CLERK_WEBHOOK_SECRET=whsec_xxxxx
```

## ✅ Step 5: Run the App!

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎉 You're Done!

- Visit `/auth/sign-up` to create your account
- You'll be redirected to `/learn` after signup
- Your user data is automatically synced to Convex!

---

## 📋 Your .env.local Should Look Like:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...
CLERK_ISSUER_URL=https://your-app.clerk.accounts.dev

# Convex (added automatically by npx convex dev)
CONVEX_DEPLOYMENT=dev:xxx...
NEXT_PUBLIC_CONVEX_URL=https://xxx.convex.cloud

# Optional (defaults work fine)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/learn
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/learn
```

---

## 🔧 Troubleshooting

**"Module not found: convex"**
- Run: `npm install`

**"Missing CLERK_PUBLISHABLE_KEY"**
- Make sure `.env.local` exists (copy from `.env.local.example`)
- Restart dev server after adding env vars

**"Convex client not initialized"**
- Make sure `npx convex dev` is running in another terminal
- Check that `NEXT_PUBLIC_CONVEX_URL` is in `.env.local`

**"Webhook failed"**
- Make sure webhook URL uses your Convex deployment URL
- Verify `CLERK_WEBHOOK_SECRET` is set in `.env.local`

---

## 🚀 Deploy to Production

1. **Deploy Convex:**
```bash
npx convex deploy
```

2. **Deploy to Vercel:**
   - Connect your GitHub repo
   - Add all environment variables (use production keys!)
   - Deploy

3. **Update Clerk Webhook:**
   - Change webhook URL to production Convex URL
   - `https://YOUR-PROD-CONVEX.convex.site/clerk-webhook`

Done! 🎊
