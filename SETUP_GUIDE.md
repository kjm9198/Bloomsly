# Small Giants - Setup Instructions

## 🚀 Quick Setup Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Clerk Authentication

1. Go to [https://clerk.com](https://clerk.com) and create a free account
2. Create a new application
3. In your Clerk dashboard, go to **API Keys**
4. Copy your keys and add them to `.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

5. Set up the webhook for user sync:
   - In Clerk dashboard, go to **Webhooks**
   - Add endpoint: `https://your-convex-url.convex.site/clerk-webhook`
   - Subscribe to events: `user.created` and `user.updated`
   - Copy the signing secret and add to `.env.local`:

```env
CLERK_WEBHOOK_SECRET=whsec_...
```

### 3. Set Up Convex Database

1. Go to [https://convex.dev](https://convex.dev) and create a free account
2. Install Convex CLI globally:

```bash
npm install -g convex
```

3. Initialize Convex in your project:

```bash
npx convex dev
```

4. This will:
   - Create a new Convex project
   - Link it to your local project
   - Generate the deployment URL
   - Automatically add `CONVEX_DEPLOYMENT` to `.env.local`

5. In your Convex dashboard, add the Clerk issuer URL:
   - Go to **Settings** → **Environment Variables**
   - Add: `CLERK_ISSUER_URL` with value from your Clerk dashboard (under JWT Templates)

### 4. Configure Clerk in Convex

1. In your Convex dashboard, go to **Settings** → **Authentication**
2. Add Clerk as a provider:
   - Select **Clerk**
   - Enter your Clerk issuer URL (found in Clerk dashboard under **JWT Templates**)

### 5. Run the Development Server

```bash
npm run dev
```

Your app will be available at [http://localhost:3000](http://localhost:3000)

## 📝 Environment Variables Checklist

Make sure your `.env.local` file has all these variables:

```env
# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Convex
CONVEX_DEPLOYMENT=dev:...
NEXT_PUBLIC_CONVEX_URL=https://....convex.cloud

# URLs (optional - defaults work for most cases)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/learn
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/learn
```

## 🔧 Troubleshooting

### "Missing Convex URL" Error
- Run `npx convex dev` to generate the URL
- Make sure `.env.local` has `NEXT_PUBLIC_CONVEX_URL`

### Authentication Not Working
- Check that both Clerk and Convex environment variables are set
- Verify webhook is configured in Clerk dashboard
- Check Convex logs for webhook errors

### Database Schema Errors
- Run `npx convex dev` to sync the latest schema
- Clear `.next` cache: `rm -rf .next`

## 📚 Next Steps

1. Create your first user by signing up at `/auth/sign-up`
2. Explore the learning dashboard at `/learn`
3. Check the Convex dashboard to see your data in real-time
4. Customize the theme in `src/app/globals.css`

## 🚢 Deploying to Production

1. Deploy Convex:
```bash
npx convex deploy
```

2. Deploy to Vercel/Netlify/etc:
   - Add all environment variables
   - Use production Clerk keys
   - Update webhook URL to production domain

3. Update Clerk webhook endpoint to production URL

---

For more details, see:
- [Clerk Documentation](https://clerk.com/docs)
- [Convex Documentation](https://docs.convex.dev)
