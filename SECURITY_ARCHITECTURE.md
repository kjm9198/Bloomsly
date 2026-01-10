# 🔒 Sproutly Security Architecture

## Executive Summary
This document defines the security architecture for Sproutly, addressing critical vulnerabilities introduced during rapid development ("vibe coding"). All code changes must comply with these security requirements.

---

## 1. Authorization vs Authentication Strategy

### Current State ✅
- **Authentication**: Handled by Clerk (OAuth, session management)
- **Identity**: `ctx.auth.getUserIdentity()` verifies user is logged in

### Security Model

#### Layer 1: Authentication (Clerk)
```
User → Clerk Session → Next.js Middleware → Authenticated Request
```

#### Layer 2: Authorization (Convex + Application Logic)
```
Authenticated User → Role Check → Resource Ownership → Action Allowed
```

### Implementation Rules

**Rule 1: Never trust client-side authentication**
```typescript
// ❌ WRONG - Client can manipulate this
const isAdmin = localStorage.getItem('isAdmin');

// ✅ CORRECT - Always fetch from server
const user = await getCurrentUser();
const isAdmin = user?.role === 'admin';
```

**Rule 2: Always verify ownership on server**
```typescript
// ❌ WRONG - No ownership check
export const updateProgress = mutation({
  args: { userId: v.id("users"), xp: v.number() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.userId, { totalXP: args.xp });
  }
});

// ✅ CORRECT - Verify caller owns the resource
export const updateProgress = mutation({
  args: { xp: v.number() },
  handler: async (ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!user) throw new Error("User not found");
    
    // User can only update their own progress
    await ctx.db.patch(user._id, { totalXP: args.xp });
  }
});
```

**Rule 3: Admin actions require explicit role check**
```typescript
// Helper function for admin authorization
async function requireAdmin(ctx: any) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Unauthorized");
  
  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
    .first();
  
  if (!user || user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }
  
  return user;
}
```

---

## 2. Middleware & Server-Side Enforcement

### Next.js Middleware (Frontend Protection)

**Current: `/src/middleware.ts`**
```typescript
// ✅ Good: Blocks unauthenticated users
export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});
```

**Enhancement Needed: Role-Based Route Protection**
```typescript
const isAdminRoute = createRouteMatcher([
  '/admin(.*)',
  '/api/admin(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  // Block unauthenticated access
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
  
  // Admin route protection (basic check - full verification in backend)
  if (isAdminRoute(request)) {
    await auth.protect();
    // Note: Full role check happens in Convex backend
  }
});
```

### Convex Backend (True Security Layer)

**Authorization Helpers** (to be created in `convex/auth.ts`):
```typescript
// Get current authenticated user
export async function getCurrentAuthUser(ctx: any) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Unauthorized");
  
  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
    .first();
  
  if (!user) throw new Error("User not found");
  return user;
}

// Require admin role
export async function requireAdmin(ctx: any) {
  const user = await getCurrentAuthUser(ctx);
  if (user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }
  return user;
}

// Check resource ownership
export function requireOwnership(userId: string, resourceOwnerId: string) {
  if (userId !== resourceOwnerId) {
    throw new Error("Forbidden: You don't own this resource");
  }
}
```

---

## 3. IDOR Prevention (Insecure Direct Object References)

### The Vulnerability
```typescript
// ❌ VULNERABLE - User can change userId in URL/request
/api/user/123/progress  → Can access any user's progress
```

### Defense Strategy

#### A. Never Accept User IDs from Client
```typescript
// ❌ WRONG - Client provides userId
export const getUserProgress = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  }
});

// ✅ CORRECT - Derive userId from auth token
export const getUserProgress = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentAuthUser(ctx);
    return user.progress;
  }
});
```

#### B. Validate Ownership for Multi-User Resources
```typescript
// For resources like "dojoClasses" where multiple users interact:
export const getDojoClass = query({
  args: { classId: v.id("dojoClasses") },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    const dojoClass = await ctx.db.get(args.classId);
    
    if (!dojoClass) throw new Error("Class not found");
    
    // Check if user is enrolled or is the teacher
    const isEnrolled = dojoClass.studentIds.includes(user._id);
    const isTeacher = dojoClass.teacherId === user._id;
    
    if (!isEnrolled && !isTeacher) {
      throw new Error("Forbidden: Not enrolled in this class");
    }
    
    return dojoClass;
  }
});
```

#### C. Admin Override Pattern
```typescript
// Admin can access any resource, but log it
export const adminGetUserProgress = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx); // Throws if not admin
    
    // Optional: Log admin access for audit
    // await logAdminAction(ctx, "VIEW_USER_PROGRESS", args.userId);
    
    return await ctx.db.get(args.userId);
  }
});
```

---

## 4. The "Vibe Coding" Vulnerability Checklist

### ⚠️ Critical Security Issues to Audit NOW

#### 1️⃣ **Mass Assignment in User Profile Updates**
**Risk**: User can elevate their role to admin by sending `role: "admin"` in update request

**Vulnerable Code**:
```typescript
// ❌ Accepts ALL fields from client
export const updateProfile = mutation({
  args: { ...v.object({ /* all user fields */ }) },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.userId, args); // Blindly accepts all fields!
  }
});
```

**Fix**: Whitelist allowed fields
```typescript
export const updateProfile = mutation({
  args: {
    displayName: v.optional(v.string()),
    avatar: v.optional(v.string()),
    // NEVER accept: role, subscription, adminOverride, clerkId
  },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    const updates: Partial<User> = {};
    
    if (args.displayName !== undefined) updates.displayName = args.displayName;
    if (args.avatar !== undefined) updates.avatar = args.avatar;
    
    await ctx.db.patch(user._id, updates);
  }
});
```

---

#### 2️⃣ **Missing Rate Limiting on Authentication**
**Risk**: Brute force attacks on login, password reset

**Fix**: Implement Clerk rate limiting + Convex action throttling
```typescript
// In Clerk Dashboard: Enable rate limiting
// Settings → Attack Protection → Rate Limiting
// - Login attempts: 5 per hour
// - Password reset: 3 per hour
```

---

#### 3️⃣ **XP/Progress Manipulation**
**Risk**: User can send arbitrary XP values to skip levels

**Vulnerable Code**:
```typescript
// ❌ Client controls XP amount
export const addXP = mutation({
  args: { amount: v.number() },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    await ctx.db.patch(user._id, {
      progress: { ...user.progress, totalXP: user.progress.totalXP + args.amount }
    });
  }
});
```

**Fix**: Server calculates XP from verified actions
```typescript
export const completeLesson = mutation({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    const lesson = await ctx.db.get(args.lessonId);
    
    if (!lesson) throw new Error("Lesson not found");
    
    // Verify user hasn't already completed it (anti-replay)
    const existingCompletion = await ctx.db
      .query("completions")
      .withIndex("by_user_and_lesson", q => 
        q.eq("userId", user._id).eq("lessonId", args.lessonId)
      )
      .first();
    
    if (existingCompletion) {
      throw new Error("Lesson already completed");
    }
    
    // SERVER calculates XP based on lesson difficulty
    const xpReward = lesson.difficulty === "easy" ? 10 : 
                     lesson.difficulty === "medium" ? 20 : 30;
    
    // Award XP
    await ctx.db.patch(user._id, {
      progress: {
        ...user.progress,
        totalXP: user.progress.totalXP + xpReward
      }
    });
    
    // Record completion
    await ctx.db.insert("completions", {
      userId: user._id,
      lessonId: args.lessonId,
      completedAt: Date.now(),
      xpAwarded: xpReward
    });
  }
});
```

---

#### 4️⃣ **Leaderboard Data Exposure**
**Risk**: Exposing email addresses, internal IDs in leaderboard

**Vulnerable Code**:
```typescript
// ❌ Returns sensitive user data
export const getLeaderboard = query({
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  }
});
```

**Fix**: Return only public-safe fields
```typescript
export const getLeaderboard = query({
  handler: async (ctx) => {
    const users = await ctx.db
      .query("users")
      .order("desc")
      .take(100);
    
    // Only expose safe fields
    return users.map(u => ({
      rank: 0, // Calculate after sorting
      displayName: u.displayName,
      avatar: u.avatar,
      level: u.progress.currentLevel,
      totalXP: u.progress.totalXP,
      // NEVER expose: email, clerkId, subscription, role
    }));
  }
});
```

---

#### 5️⃣ **Subscription Bypass via Client-Side Checks**
**Risk**: User modifies localStorage/state to unlock premium content

**Vulnerable Code**:
```typescript
// ❌ Client-side check only
function PremiumLesson() {
  const hasSubscription = localStorage.getItem('isPremium') === 'true';
  if (!hasSubscription) return <PaywallScreen />;
  return <LessonContent />;
}
```

**Fix**: Server-side subscription verification
```typescript
// Backend
export const getPremiumLesson = query({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    const lesson = await ctx.db.get(args.lessonId);
    
    if (!lesson) throw new Error("Lesson not found");
    
    // Check if lesson requires subscription
    if (lesson.requiresSubscription) {
      const hasAccess = 
        user.subscription.status === "active" ||
        (user.adminOverride?.hasAccess === true);
      
      if (!hasAccess) {
        throw new Error("Subscription required");
      }
    }
    
    return lesson;
  }
});
```

---

## 5. Additional Security Measures

### Input Validation
```typescript
// Always validate and sanitize inputs
export const updateDisplayName = mutation({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    const user = await getCurrentAuthUser(ctx);
    
    // Validation
    if (args.name.length < 2 || args.name.length > 50) {
      throw new Error("Name must be 2-50 characters");
    }
    
    // Sanitization (prevent XSS)
    const sanitizedName = args.name.trim().replace(/[<>]/g, '');
    
    await ctx.db.patch(user._id, { displayName: sanitizedName });
  }
});
```

### Audit Logging for Admin Actions
```typescript
export const auditLog = defineTable({
  adminId: v.id("users"),
  action: v.string(),
  targetUserId: v.optional(v.id("users")),
  details: v.string(),
  timestamp: v.number(),
  ipAddress: v.optional(v.string()),
});
```

### Content Security Policy (CSP)
Add to `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
      ],
    },
  ];
}
```

---

## Implementation Roadmap

### Phase 1: Critical Fixes (DO NOW)
- [ ] Create `convex/auth.ts` with helper functions
- [ ] Audit all mutations for IDOR vulnerabilities
- [ ] Fix `updateInterfaceLanguage` to derive userId from auth
- [ ] Add ownership checks to all user-specific queries
- [ ] Implement mass assignment protection

### Phase 2: Enhanced Security
- [ ] Add audit logging for admin actions
- [ ] Implement CSP headers
- [ ] Add input validation library (Zod)
- [ ] Rate limiting on mutations

### Phase 3: Monitoring
- [ ] Set up Sentry for error tracking
- [ ] Monitor failed auth attempts
- [ ] Alert on suspicious activity patterns

---

## Testing Checklist

Before deploying, verify:

1. **IDOR Test**: Try accessing `/api/users/[someone-elses-id]` → Should return 403
2. **Role Escalation Test**: Try sending `role: "admin"` in profile update → Should be ignored
3. **XP Manipulation Test**: Try sending `addXP({ amount: 999999 })` → Should validate action
4. **Subscription Bypass Test**: Access premium content without sub → Should block
5. **Admin Route Test**: Non-admin accessing `/admin` → Should redirect

---

## Emergency Response

If a security incident occurs:

1. **Immediate**: Revoke all active sessions via Clerk Dashboard
2. **Audit**: Check Convex logs for suspicious activity
3. **Patch**: Deploy security fix immediately
4. **Notify**: Inform affected users if data was accessed
5. **Document**: Record incident in security log

---

## Questions?

Contact: Security Team
Last Updated: January 10, 2026
