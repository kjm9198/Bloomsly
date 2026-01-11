# Sproutly Coding Game - Agent Continuation Prompt

## Project Overview
You are working on **Sproutly**, a coding education platform with a visual Python learning game located at `/src/app/classes/page.tsx`. The game teaches programming through a robot navigation puzzle system.

## 🎨 Design System & Rules

### **CRITICAL DESIGN RULES - MUST FOLLOW:**

1. **Button Standards:**
   - ONLY use shadcn UI `<Button>` components from `@/components/ui/button`
   - Never create custom `<button>` elements
   - Wrap buttons in `<motion.div>` for animations (from framer-motion)
   - Example:
   ```tsx
   <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
     <Button onClick={handler} className="...">Content</Button>
   </motion.div>
   ```

2. **Icon Standards:**
   - Use Lucide React icons for UI elements (Play, Zap, Trophy, Check, etc.)
   - Use `fi-rr-user-robot` from Flaticon for robot/character representations
   - **NO EMOJIS ANYWHERE** - replace all emojis with appropriate icons
   - Consistent robot SVG theme across all units and levels

3. **Spacing & Layout:**
   - Add breathing room between elements (use gap-4, gap-6, space-y-4, etc.)
   - Use `leading-relaxed` for text readability
   - Proper padding in cards: `p-4 sm:p-6 lg:p-8`
   - Avoid cramped layouts - elements should have clear visual separation

4. **Typography:**
   - Headers: `text-2xl lg:text-3xl font-black tracking-tight`
   - Body text: `text-sm sm:text-base leading-relaxed`
   - Labels: `text-xs font-bold uppercase tracking-wider`
   - Always use `font-mono` for code

5. **Color Palette:**
   - Primary: Indigo/Purple (`from-indigo-500 to-purple-600`)
   - Success: Emerald/Teal (`from-emerald-500 to-teal-500`)
   - Warning: Amber/Orange
   - Background: `bg-slate-900`, `bg-slate-800/40`
   - Borders: `border-slate-700/50`, `border-indigo-500/30`

6. **Glassmorphism Effects:**
   - Use `backdrop-blur-xl`, `backdrop-blur-2xl`
   - Combine with low opacity backgrounds: `bg-slate-900/30`, `bg-indigo-950/40`
   - Add glowing borders: `border border-indigo-500/30 shadow-2xl shadow-indigo-500/20`

7. **Code Editor Standards:**
   - Remove click-to-paste functionality from Available Commands
   - Display commands as static chips: `<div className="px-3 py-2 bg-slate-800/80 text-emerald-400 font-mono border border-slate-700/50">{cmd}</div>`
   - Add editor attributes for better typing:
     ```tsx
     autoComplete="off"
     autoCorrect="off"
     autoCapitalize="none"
     translate="no"
     ```
   - Line numbers in left gutter
   - Syntax: Emerald text on dark slate background

8. **Translation System (CRITICAL):**
   - **ALL user-facing text MUST support 3 languages:** English (en), Vietnamese (vi), Polish (pl)
   - Use `TranslatedText` type: `{ en: string, vi: string, pl: string }`
   - Use `getText()` helper function to retrieve text:
     ```tsx
     getText(currentLevel.title, language)  // Returns string based on current language
     ```
   - **NEVER hardcode English-only strings** in:
     - Level titles, descriptions, instructions
     - Button labels (except "XP", "OK" which are universal)
     - Tutorial text, hints, success messages
     - UI labels, tooltips, error messages
   - Example pattern:
     ```tsx
     // ✅ CORRECT - Supports all languages
     const title = {
       en: "Baby Steps",
       vi: "Bước Đầu Tiên", 
       pl: "Pierwsze Kroki"
     };
     
     // ❌ WRONG - English only
     const title = "Baby Steps";
     ```
   - When adding new text, ALWAYS provide all 3 translations
   - Use Google Translate if unsure, then mark for review: `// TODO: Verify translation`

9. **Build & Deployment Rules:**
   - **ALWAYS run `npm run build` before committing**
   - Build MUST complete with 0 errors (warnings are acceptable)
   - **NEVER push code that doesn't build**
   - Vercel deployment checklist:
     1. Test locally: `npm run dev`
     2. Build locally: `npm run build`
     3. Fix all TypeScript errors
     4. Fix all React hook errors
     5. Test in browser (Chrome & Safari minimum)
     6. Commit with clear message
     7. Push to main branch
     8. Verify Vercel auto-deploys successfully
     9. Test production URL
   - If Vercel build fails:
     - Check build logs in Vercel dashboard
     - Reproduce locally with `npm run build`
     - Fix errors before pushing again
   - Environment variables must be set in Vercel dashboard (not in code)

## 🚀 Sproutly 2026 Dashboard Aesthetic

Transform the platform from **flat 2020-style layouts** into **spatial glassmorphic interfaces** with:

- **Holographic Displays:** Circuit mesh backgrounds, scanline overlays, animated glows
- **3D Spatial Depth:** Perspective transforms, hover scale effects, layered z-index
- **Tactile Physics:** Smooth Framer Motion animations, spring transitions
- **Mission-Style Language:** "Mission Intel", "Tactical Brief", "Execute", "Initiate"
- **HUD Elements:** Floating status bars, corner notifications, progress indicators

## 📁 Current File Structure

```
/src/app/classes/page.tsx          # Main game page (3878 lines)
/src/components/learning/
  ├── code-playground-game.tsx     # Game component with grid/editor
  ├── pattern-matching-game.tsx
  └── python-challenge.tsx
/src/components/layout/
  ├── circuit-mesh-background.tsx  # Holographic background effect
  ├── unified-sidebar.tsx
  └── mobile-nav.tsx
/src/components/ui/
  ├── button.tsx                   # Shadcn button (USE THIS)
  └── [other shadcn components]
```

## ✅ Completed Work

### Hook Order Fix
- Fixed React hook order error by lifting `selectedStep` state to top-level
- Added `useEffect` to reset `selectedStep` when level changes
- Removed duplicate hooks inside conditionals
- Build now succeeds with 0 errors

### Mission Briefing Interface
Location: `/src/app/classes/page.tsx`, lines 3436-3805

**Implemented:**
- Holographic frame container with backdrop-blur and glowing borders
- Dual-pane layout:
  - LEFT: Command Console (4 mission phases with interactive selection)
  - RIGHT: Visual Intel (dynamic content based on selected phase)
- 4 Mission Phases:
  1. Mission Overview (Target icon)
  2. Tactical Intel (Shield icon, numbered steps)
  3. Command Reference (Terminal icon, code examples)
  4. **Interactive Demo** (Eye icon, actual CodePlaygroundGame component)
- Progress bar showing phase completion
- Previous/Next navigation buttons
- INITIATE MISSION button with shimmer effect (using shadcn Button)
- Framer Motion slide animations between phases
- Scanline overlay animation

### UI Improvements
- All buttons converted to shadcn Button components
- Removed click-to-paste from Available Commands
- Added editor-friendly input attributes
- Robot icon (`fi-rr-user-robot`) standardized across all units
- Replaced emoji icons with Lucide icons (Zap, Trophy, Check, etc.)
- Improved spacing and line-height for readability

## 🎯 Remaining Tasks

### 1. Complete Emoji Removal
**Status:** Partially done (70% complete)

**Files to check:**
- `/src/app/classes/page.tsx` - Check level data for remaining emojis in:
  - Level titles
  - Level descriptions
  - Intro text (why, howItWorks, example)
  - Success messages
  - Hint text

**Search for these patterns:**
```bash
grep -r "🚀\|🤖\|🏆\|⭐\|✨\|💡\|🛡\|📚\|💻\|🎯\|⚡\|👾" src/app/classes/page.tsx
```

**Replace with:**
- 🚀 → `<i className="fi-rr-user-robot" />`
- 💡 → "Tip:" or `<Lightbulb className="w-4 h-4" />`
- ⚡ → `<Zap className="w-4 h-4" />`
- 🏆 → `<Trophy className="w-4 h-4" />`
- ⭐ → `<Star className="w-4 h-4" />`

### 2. Spacing Adjustments
**Status:** 50% complete

**Areas needing more breathing room:**

**Level Grid Cards** (`/src/app/classes/page.tsx` ~line 3290):
```tsx
// Current: Cramped level cards
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">

// Change to:
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
```

**Mission Briefing Phases** (~line 3530):
```tsx
// Add more vertical spacing
<div className="space-y-4">  // Change to space-y-5 or space-y-6
```

**Code Editor** (`/src/components/learning/code-playground-game.tsx`):
- Increase padding around editor: `p-4 sm:p-6`
- Add gap between Available Commands chips: `gap-2 sm:gap-3`

### 3. Final Polish

**Mission Briefing:**
- Test all 4 phases transition smoothly
- Verify Interactive Demo works correctly
- Check mobile responsiveness (phases stack vertically)
- Ensure Previous/Next buttons disable correctly

**Level Cards:**
- Verify robot icon displays consistently
- Check all XP badges use Zap icon
- Ensure completion overlay shows Trophy/Check icons

**Code Editor:**
- Test Tab key (4-space indent)
- Test Enter key after `:` (auto-indent)
- Verify no autocorrect/autocomplete interference

## 🛠️ Common Code Patterns

### Shadcn Button with Motion
```tsx
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  <Button 
    onClick={handler}
    className="bg-linear-to-r from-emerald-500 to-teal-500"
  >
    <Play className="w-5 h-5 mr-2" />
    Execute
  </Button>
</motion.div>
```

### Glassmorphic Card
```tsx
<div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300">
  {/* Content */}
</div>
```

### Replace Emoji with Icon
```tsx
// Before:
<span>⚡ 50 XP</span>

// After:
<span className="flex items-center gap-2">
  <Zap className="w-4 h-4" /> 50 XP
</span>
```

### Robot Icon Everywhere
```tsx
// Unit icons:
iconClass: "fi-rr-user-robot"

// Level cards:
<i className="fi-rr-user-robot text-indigo-300" />

// Mission header:
<i className="fi-rr-user-robot text-3xl text-indigo-300" />
```

## 📝 Key Files Reference

### Main Game Page
`/src/app/classes/page.tsx`
- Lines 1-2850: Level data (DEMO_LEVELS array)
- Lines 2855-2870: Unit configuration
- Lines 2878-2975: State management & hooks
- Lines 3050-3065: Unit definitions with robot icons
- Lines 3135-3430: Level selection screen
- Lines 3436-3805: Mission briefing screen
- Lines 3810+: Active game screen

### Game Component
`/src/components/learning/code-playground-game.tsx`
- Lines 1-80: 3D spatial wrapper
- Lines 880-910: Available Commands section (static, no click)
- Lines 910-970: Code editor with line numbers
- Lines 1010-1030: Execute button (shadcn)

## 🎯 Next Steps Priority

1. **HIGH:** Search and replace remaining emojis with icons
2. **HIGH:** Increase spacing in level grid (gap-4 → gap-6)
3. **MEDIUM:** Test mission briefing on mobile
4. **MEDIUM:** Add more vertical spacing in phase content
5. **LOW:** Fine-tune hover animations

## 🚨 Important Notes

- **Always use absolute imports:** `@/components/...`, `@/lib/...`
- **Test builds after changes:** `npm run build`
- **Check hook order:** Never declare hooks inside conditionals
- **Maintain language support:** All text supports `en`, `vi`, `pl`
- **XP system:** Levels reward 20-1000 XP, with optimal move bonuses
- **NO ENGLISH-ONLY TEXT:** Every user-facing string must have 3 language translations
- **Build before commit:** Zero tolerance for code that doesn't build
- **Vercel auto-deploys:** Pushing to main triggers automatic deployment
- **Environment variables:** Never commit `.env` files, set in Vercel dashboard
- **TypeScript strict mode:** Fix all type errors, don't use `any` unless absolutely necessary

## 🌍 Translation Examples

### Adding New Level Text
```tsx
// Level title
title: {
  en: "Loop Master",
  vi: "Bậc Thầy Vòng Lặp",
  pl: "Mistrz Pętli"
}

// Description
description: {
  en: "Master the art of loops with complex patterns.",
  vi: "Làm chủ nghệ thuật vòng lặp với các mẫu phức tạp.",
  pl: "Opanuj sztukę pętli ze złożonymi wzorami."
}

// Instructions
instruction: {
  en: "Move the robot to the goal using loops.",
  vi: "Di chuyển robot đến đích bằng vòng lặp.",
  pl: "Przenieś robota do celu używając pętli."
}
```

### Using Translations in Components
```tsx
// Import the helper
import { useI18n } from "@/providers/i18n-provider";

// In component
const { locale } = useI18n();
const language: Language = locale;

// Display translated text
<h1>{getText(currentLevel.title, language)}</h1>
<p>{getText(intro.why, language)}</p>

// For arrays
{intro.howItWorks.map(item => (
  <p key={i}>{getText(item, language)}</p>
))}
```

### Button Labels (Special Cases)
```tsx
// Technical terms - keep English or translate
"Execute" → { en: "Execute", vi: "Thực thi", pl: "Wykonaj" }
"Reset" → { en: "Reset", vi: "Đặt lại", pl: "Resetuj" }
"Next" → { en: "Next", vi: "Tiếp", pl: "Dalej" }
"Back" → { en: "Back", vi: "Quay lại", pl: "Wstecz" }

// Universal terms - can stay as is
"XP", "OK", "Python", "JavaScript"
```

## 🚢 Vercel Deployment Guide

### Pre-Deployment Checklist
```bash
# 1. Run dev server - test all features
npm run dev
# Open http://localhost:3000, click through UI

# 2. Build production version
npm run build
# Must complete with "✓ Compiled successfully"

# 3. Check for errors
# Look for:
# - TypeScript errors
# - React hook errors  
# - Missing imports
# - Unused variables (warnings OK)

# 4. Test production build locally (optional)
npm run start
```

### Deployment Process
```bash
# 1. Stage changes
git add .

# 2. Commit with descriptive message
git commit -m "feat: add mission briefing interface with interactive demo"
# OR
git commit -m "fix: resolve hook order error in GamePage"
# OR  
git commit -m "style: improve spacing and remove emojis"

# 3. Push to main
git push origin main

# 4. Monitor Vercel
# - Auto-deployment starts immediately
# - Check https://vercel.com/your-project/deployments
# - Wait for "Ready" status (usually 2-3 minutes)
# - Click deployment URL to test live site
```

### If Deployment Fails
```bash
# 1. Check Vercel build logs
# Look for the exact error message

# 2. Reproduce locally
npm run build
# Should show same error

# 3. Fix the error
# Common issues:
# - Missing environment variables
# - TypeScript errors
# - Import path issues (use @/ for absolute paths)
# - Missing dependencies in package.json

# 4. Test fix
npm run build
# Verify "✓ Compiled successfully"

# 5. Redeploy
git add .
git commit -m "fix: resolve build error"
git push origin main
```

### Environment Variables in Vercel
```bash
# Never commit these files:
.env
.env.local
.env.production

# Instead, set in Vercel Dashboard:
# 1. Go to project settings
# 2. Click "Environment Variables"
# 3. Add variables:
#    - CONVEX_DEPLOYMENT
#    - NEXT_PUBLIC_CONVEX_URL
#    - NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
#    - CLERK_SECRET_KEY
# 4. Redeploy for changes to take effect
```

## 🚨 Important Notes

## 🔗 Dependencies

```json
{
  "framer-motion": "^11.x",
  "lucide-react": "^0.x",
  "convex": "^1.x",
  "@clerk/nextjs": "^5.x",
  "next": "16.0.8"
}
```

## 📞 Common Commands

```bash
# Build
npm run build

# Dev server
npm run dev

# Search emojis
grep -r "💡\|🚀\|⚡" src/app/classes/page.tsx

# Find all buttons
grep -r "<button" src/
```

---

## 🎬 Start Here

Begin by:
1. Reading this entire document
2. Running `npm run build` to verify current state
3. Searching for remaining emojis: `grep -r "💡\|🚀\|⚡\|🏆\|⭐" src/app/classes/page.tsx`
4. Incrementally replace emojis with icons
5. Test in browser after each change
6. Increase spacing in cramped areas

**Remember:** Every button must be a shadcn Button. Every emoji must be an icon. Every layout needs breathing room.

Good luck! 🎮 (oops, I mean... <Play className="w-4 h-4" />)
