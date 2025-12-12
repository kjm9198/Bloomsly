# LearnPath - Getting Started Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager
- Clerk account (free tier: https://clerk.com/sign-up)
- Convex account (free tier: https://convex.dev)

### Initial Setup

```bash
# 1. Navigate to project directory
cd learning-platform

# 2. Install dependencies (already done)
npm install

# 3. Copy environment template
cp .env.local.example .env.local

# 4. Fill in your API keys in .env.local
# Edit: CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, CONVEX_DEPLOYMENT

# 5. Deploy Convex schema
npx convex deploy

# 6. Start development server
npm run dev

# Visit http://localhost:3000
```

---

## 📋 Current Project Status

### ✅ Completed
- [x] Project structure and folder organization
- [x] TypeScript types and enums
- [x] Database schema (Convex)
- [x] Server functions (14 Convex functions)
- [x] Sidebar navigation component
- [x] Dojo class join/view pages
- [x] Teacher dashboard
- [x] Dual-track system (English & CS)
- [x] Configuration for 8-level progression
- [x] Responsive design (mobile/tablet/desktop)

### ⏳ Next Priority Tasks

#### Task 1: Clerk Authentication (4-6 hours)
**Files to create/modify:**
- Create: `src/app/auth/sign-in/page.tsx`
- Create: `src/app/auth/sign-up/page.tsx`
- Modify: `src/app/layout.tsx` - Add ClerkProvider
- Create: `middleware.ts` - Add route protection
- Create: `src/app/api/webhooks/clerk/route.ts` - User sync webhook

**Steps:**
1. Get Clerk API keys from dashboard
2. Add keys to `.env.local`
3. Create sign-in/sign-up pages using Clerk components
4. Wrap app with ClerkProvider
5. Add middleware to protect routes
6. Create webhook endpoint for user creation

**Reference:**
```tsx
// Example: Sign-in page
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return <SignIn />;
}
```

#### Task 2: Convex Integration (3-4 hours)
**Files to create/modify:**
- Modify: `src/app/layout.tsx` - Add ConvexProvider
- Create: `convex.ts` - Convex client setup
- Modify: `src/app/api/webhooks/clerk/route.ts` - Call Convex functions

**Steps:**
1. Run `npx convex deploy` to deploy schema
2. Add ConvexProvider to root layout
3. Create Convex client utility
4. Update webhook to sync users to Convex
5. Test with Clerk webhook dashboard

**Reference:**
```tsx
// Root layout with Convex
import { ConvexProvider, ConvexReactClient } from "convex/react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <ConvexProvider client={convex}>
        {children}
      </ConvexProvider>
    </ClerkProvider>
  );
}
```

#### Task 3: Update Learn Page (3-5 hours)
**Files to create/modify:**
- Modify: `src/app/learn/page.tsx` - Add track switching, real data
- Create: `src/context/TrackContext.tsx` - Track state management
- Modify: `src/components/layout/dashboard-layout.tsx` - Use context instead of state

**Steps:**
1. Create React context for track state
2. Modify dashboard-layout to use context
3. Update learn page to display track-specific levels
4. Add Convex queries to get user progress
5. Display actual lesson data from config

#### Task 4: Exercise System (4-6 hours)
**Files to create/modify:**
- Create: `src/components/exercises/exercise-card.tsx`
- Create: `src/components/exercises/exercise-validator.ts`
- Modify: `src/app/lesson/[id]/page.tsx` - Add exercises
- Create: Server action for submitting answers

**Steps:**
1. Create exercise card component
2. Implement answer validation logic
3. Add XP calculation based on difficulty/speed
4. Connect to Convex `exerciseResults` table
5. Update user progress on correct answers

---

## 🏗️ Architecture Overview

### Frontend Layer
```
App Router (Next.js 15)
├── Layout (sidebar + navbar + content)
├── Pages (learn, profile, teacher, dojo, auth)
└── Components (reusable UI elements)
```

### Backend Layer
```
Convex Functions
├── User management (createOrUpdateUser)
├── Progress tracking (updateLessonProgress)
├── Class operations (createDojoClass, joinDojoClass)
└── Leaderboards (getClassLeaderboard)
```

### Data Flow
```
Client (React) 
  → Clerk Auth 
  → Convex Functions 
  → Database (Convex)
```

---

## 📚 File Organization Guide

**Key Directories:**
- `src/app/` - Pages (Next.js App Router)
- `src/components/` - Reusable React components
- `src/types/` - TypeScript type definitions
- `src/config/` - Configuration files (exercises, levels, lessons)
- `src/lib/` - Utility functions
- `convex/` - Convex schema and functions

**Important Files:**
- `src/types/index.ts` - All type definitions
- `src/config/exercises.ts` - Track configuration (ENGLISH, CS)
- `convex/schema.ts` - Database tables
- `convex/functions.ts` - Server functions
- `.env.local.example` - Environment variable template

---

## 🔧 Development Workflow

### Running the App
```bash
npm run dev           # Start dev server (localhost:3000)
npm run build         # Production build
npm start             # Start production server
npm run lint          # Run ESLint
```

### Working with Convex
```bash
npx convex deploy     # Deploy schema changes
npx convex dev        # Start Convex dev server
npx convex logs       # View server logs
```

### Database Exploration
```bash
# Open Convex dashboard
npx convex dashboard
# Then open http://localhost:3000/_convex/dashboard/
```

---

## 🧪 Testing Checklist

When adding new features, verify:
- [ ] Page loads without errors
- [ ] Sidebar navigation works
- [ ] Mobile responsive (test on mobile device or DevTools)
- [ ] TypeScript compiles (no type errors)
- [ ] Convex functions callable (test in dashboard)
- [ ] Mock data displays correctly
- [ ] Links navigate to correct pages

---

## 📝 Code Examples

### Using Convex in Components
```tsx
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function MyComponent() {
  const user = useQuery(api.users.getUserByClerkId, { clerkId: "user_xxx" });
  
  if (user === undefined) return <div>Loading...</div>;
  
  return <div>{user?.displayName}</div>;
}
```

### Creating Server Actions
```tsx
"use server"

import { createOrUpdateUser } from "@/convex/functions";

export async function syncUserToConvex(userId: string) {
  // Call Convex function from server action
  await createOrUpdateUser({
    clerkId: userId,
    // ... other data
  });
}
```

### Using Track Context
```tsx
"use client"

import { useContext } from "react";
import { TrackContext } from "@/context/TrackContext";

export function MyComponent() {
  const { activeTrack, setActiveTrack } = useContext(TrackContext);
  
  return (
    <button onClick={() => setActiveTrack("english")}>
      Switch to {activeTrack}
    </button>
  );
}
```

---

## 🐛 Troubleshooting

### Dev Server Won't Start
```bash
# Kill existing process
pkill -f "next dev"

# Clear cache
rm -rf .next

# Restart
npm run dev
```

### Convex Deploy Fails
```bash
# Verify deployment key in .env.local
# Run from project root directory
cd learning-platform
npx convex deploy
```

### CSS Not Loading
```bash
# Verify Tailwind is configured
# Check: tailwind.config.ts exists
# Check: postcss.config.mjs exists
# Clear cache: rm -rf .next
```

### TypeScript Errors
```bash
# Type check entire project
npx tsc --noEmit

# Check specific file
npx tsc src/app/page.tsx --noEmit
```

---

## 📞 Support Resources

- **Clerk Documentation**: https://clerk.com/docs
- **Convex Documentation**: https://docs.convex.dev
- **Next.js App Router**: https://nextjs.org/docs/app
- **Tailwind CSS v4**: https://tailwindcss.com/docs
- **React Documentation**: https://react.dev

---

## 🎯 Success Metrics

Track MVP completion:
- [ ] User can sign up/login with Clerk
- [ ] User profile syncs to Convex database
- [ ] User can switch between English and CS tracks
- [ ] User can view track-specific levels
- [ ] User can view lessons
- [ ] User can attempt exercises
- [ ] User progress saves to database
- [ ] Teacher can create classes
- [ ] Student can join classes with code
- [ ] Leaderboard displays student points
- [ ] Teacher can award bonus points

---

## 📊 Project Timeline Estimate

- **Clerk Integration**: 4-6 hours
- **Convex Setup**: 3-4 hours
- **Learn Page Update**: 3-5 hours
- **Exercise System**: 4-6 hours
- **UI Polish & Testing**: 3-4 hours
- **Deployment Setup**: 2-3 hours

**Total Estimated**: 20-30 hours for Phase 1 MVP

---

**Last Updated**: December 12, 2025  
**Next Session**: Setup Clerk Authentication
