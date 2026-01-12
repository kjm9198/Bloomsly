# Sproutly Learning Platform - Agent Handoff Prompt (January 2026)

## Project Overview
You are taking over development of **Sproutly**, a gamified coding education platform built with:
- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (uses `bg-linear-to-*` NOT `bg-gradient-to-*`)
- **Framer Motion** for animations
- **Convex** for backend/database
- **Clerk** for authentication
- **Recharts** for data visualization

## Workspace Location
```
/Users/kajotem/Documents/VSC/Sproutly/learning-platform
```

## Key Architecture

### Layout System
- **AppShell** (`/src/components/layout/app-shell.tsx`) - Global layout wrapper with collapsible sidebar
- **SidebarProvider** - Global state management for sidebar collapse/expand with localStorage persistence
- Responsive breakpoint: `lg:` (768px+) for desktop, default for mobile

### Main Pages
| Page | Path | Purpose |
|------|------|---------|
| Dashboard | `/learn` | User stats, learning path, leaderboard |
| Profile | `/profile` | User profile, achievements, skill radar |
| Settings | `/settings` | iOS-style grouped settings cells |
| Mission Hub | `/classes` | Level selector grid with XP locking |
| Game | `/classes` (game viewState) | CodePlaygroundGame with Victory Modal |

### Game System
- **DEMO_LEVELS** array in `/src/app/classes/page.tsx` (20 levels across 4 units)
- **viewState**: `'levels'` | `'intro'` | `'game'`
- **Victory Modal** in `/src/components/learning/code-playground-game.tsx` with Replay/Next Mission buttons
- XP/Star locking system: First 5 levels free, rest require admin unlock

## Recent Changes (January 2026)

### Mobile Bento Grid Overhaul (Just Completed)
Refactored all pages from vertical stacking to 2-column responsive grid:

1. **Settings** - Converted to iOS-style grouped cells with `SettingsGroup` and `SettingsCell` components
2. **Learn/Profile** - Changed from `grid-cols-12` to `grid-cols-2 lg:grid-cols-12`
3. **Classes** - Level tiles now `grid-cols-3 sm:grid-cols-4` on mobile
4. All pages now scrollable on mobile (`overflow-y-auto lg:overflow-hidden`)

### Previous Fixes
- ✅ Black screen fix (undefined currentLevel safety checks)
- ✅ Victory Modal (manual Replay/Next navigation)
- ✅ Removed auto-advance setTimeout
- ✅ Blue stripe header removal
- ✅ AppShell migration for all pages

## Code Patterns

### Responsive Classes
```tsx
// Font scaling
className="text-xs lg:text-sm"
className="text-[9px] lg:text-[10px]"

// Size scaling
className="w-7 h-7 lg:w-8 lg:h-8"
className="p-3 lg:p-4"
className="gap-2 lg:gap-4"

// Grid columns
className="grid-cols-2 lg:grid-cols-12"
className="col-span-1 lg:col-span-3"
className="col-span-2 lg:col-span-8"
```

### GlassCard Component (used in Dashboard/Profile)
```tsx
function GlassCard({ children, className = "" }) {
  return (
    <motion.div
      className={\`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-3 lg:p-4 \${className}\`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
```

### Tailwind v4 Gradient Syntax
```tsx
// ✅ Correct
className="bg-linear-to-br from-indigo-500 to-purple-600"

// ❌ Wrong (will trigger lint warning)
className="bg-gradient-to-br from-indigo-500 to-purple-600"
```

## i18n System
- Provider: `/src/providers/i18n-provider.tsx`
- Hook: `const { t, locale, setLocale } = useI18n()`
- Supported: English (en), Polish (pl), Vietnamese (vi)
- Level content uses `TranslatedText` objects: `{ en: "...", pl: "...", vi: "..." }`

## Convex Queries
```tsx
// User data
const { user, isLoading } = useCurrentUser();
const classes = useQuery(api.functions.getClasses, { language: locale });
const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10 });
const classProgress = useQuery(api.functions.getUserClassProgress, user?._id ? { userId: user._id } : 'skip');
```

## Known Lint Warnings (Pre-existing, Non-blocking)
- Unused imports in classes/page.tsx (PatternMatchingGame, FloatingHUDHeader, etc.)
- Math.random() in AnimatedBackground (impure function warning)
- setState in useEffect warnings (cascading render warnings)

## Deployment
- **Platform**: Vercel (auto-deploys on push to main)
- **Commands**: 
  ```bash
  git add . && git commit -m "message" && git push
  ```

## File Structure Reference
```
src/
├── app/
│   ├── learn/page.tsx          # Dashboard
│   ├── profile/page.tsx        # Profile page
│   ├── settings/page.tsx       # Settings (iOS-style)
│   ├── classes/page.tsx        # Mission Hub + Game (3800+ lines)
│   └── layout.tsx              # Root layout
├── components/
│   ├── layout/
│   │   ├── app-shell.tsx       # Global wrapper
│   │   └── sidebar-provider.tsx
│   ├── learning/
│   │   └── code-playground-game.tsx  # Game component
│   └── ui/                     # shadcn/ui components
├── hooks/
│   └── use-current-user.ts
├── providers/
│   ├── convex-clerk-provider.tsx
│   └── i18n-provider.tsx
└── lib/
    └── i18n.ts
```

## Design Rules

### Button Standards
- Use shadcn `<Button>` from `@/components/ui/button`
- Wrap in `<motion.div>` for animations
- NO custom `<button>` elements

### Icon Standards  
- Use Lucide React icons (Play, Zap, Trophy, Check, etc.)
- Use `fi-rr-user-robot` for robot representations
- **NO EMOJIS** - use icons instead

### Color Palette
- Primary: Indigo/Purple (`from-indigo-500 to-purple-600`)
- Success: Emerald/Teal (`from-emerald-500 to-teal-500`)
- Warning: Amber/Orange
- Background: `bg-slate-900`, `bg-slate-950`
- Glass: `bg-white/5 backdrop-blur-md border-white/10`

## How to Continue

1. **Read context first** - Use file reading to understand current state before editing
2. **Use `lg:` breakpoint** - Mobile-first, desktop styles use `lg:` prefix
3. **Tailwind v4 syntax** - Use `bg-linear-to-*` for gradients
4. **Test changes** - Check for TypeScript errors after edits
5. **Deploy** - Push to main branch for auto-deploy to Vercel

## Common Tasks

### Add a new page
1. Create file in `/src/app/[route]/page.tsx`
2. Wrap content in `<AppShell bgClass="bg-slate-950">`
3. Use responsive grid: `grid-cols-2 lg:grid-cols-12`

### Modify game levels
- Edit `DEMO_LEVELS` array in `/src/app/classes/page.tsx` (starts around line 420)
- Each level has: `id`, `title`, `description`, `grid`, `intro`, `xpReward`, `solution`

### Fix mobile layout
- Add `overflow-y-auto lg:overflow-hidden` to container
- Use `col-span-1` or `col-span-2` for mobile columns
- Scale fonts/sizes with `lg:` variants

---

**Ready to continue development. Ask me what you'd like to build or fix!**
