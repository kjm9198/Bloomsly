# LearnPath - Developer Quick Reference

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Navigate to http://localhost:3000
```

## File Locations - Quick Reference

| Feature | Files |
|---------|-------|
| **Horizontal Level Map** | `src/components/learning/level-map.tsx` |
| **Level Cards** | `src/components/learning/level-node.tsx` |
| **Lesson Cards** | `src/components/learning/lesson-card.tsx` |
| **Navigation** | `src/components/layout/navbar.tsx` |
| **Level/Lesson Config** | `src/config/exercises.ts` |
| **AI Integration** | `src/lib/ai.ts` |
| **Utility Helpers** | `src/lib/utils.ts` |
| **Type Definitions** | `src/types/index.ts` |
| **Pages** | `src/app/*/page.tsx` |

## Common Development Tasks

### Add a New Exercise Type

1. **Update type definition**:
   ```typescript
   // src/types/index.ts
   export enum ExerciseType {
     // ... existing types
     NEW_TYPE = "new-type",
   }
   ```

2. **Add configuration**:
   ```typescript
   // src/config/exercises.ts
   export const EXERCISE_TYPE_CONFIG = {
     [ExerciseType.NEW_TYPE]: {
       name: "New Type",
       icon: "icon-name",
       description: "Description",
       estimatedDuration: 60,
     },
   }
   ```

3. **Create component**:
   ```typescript
   // src/components/exercises/new-type.tsx
   "use client";
   export function NewTypeExercise({ exercise }: Props) {
     // Implementation
   }
   ```

### Generate AI Exercises

```typescript
import { generateExercisesWithAI, generateExercisePrompt } from '@/lib/ai';

const exercises = await generateExercisesWithAI(
  generateExercisePrompt('Variables', 'beginner', ExerciseType.MULTIPLE_CHOICE, 3)
);
```

### Add a New Level

1. **Add to LEVELS_CONFIG**:
   ```typescript
   // src/config/exercises.ts
   {
     id: "level-9",
     title: "New Level Title",
     description: "...",
     difficulty: DifficultyLevel.EXPERT,
     position: 8,
     color: "cyan",
     rewardXP: 400,
   }
   ```

2. **Add lessons**:
   ```typescript
   "level-9": [
     {
       id: "lesson-9-1",
       title: "First Lesson",
       description: "...",
       topic: "Topic",
       difficulty: DifficultyLevel.EXPERT,
       estimatedDuration: 600,
       order: 1,
     },
   ]
   ```

### Create a New Route

1. **Create directory**: `src/app/[route-name]/`
2. **Add page.tsx**:
   ```typescript
   export default function PageName() {
     return (
       <div className="min-h-screen bg-gray-50 py-8">
         {/* Content */}
       </div>
     );
   }
   ```
3. **Import from @/**: `@/components`, `@/lib`, `@/types`

### Style a Component

**Use these helpers**:
```typescript
import { 
  getDifficultyColor,      // text color
  getDifficultyBgColor,    // background color
  formatTime,              // seconds → "5m"
  formatTotalTime,         // seconds → "1 hour 30 minutes"
  getLevelColor,           // gradient color
  calculateProgressPercentage,
} from '@/lib/utils';
```

**Color utilities**:
```typescript
getDifficultyColor(DifficultyLevel.BEGINNER)    // "text-emerald-600"
getDifficultyBgColor(DifficultyLevel.BEGINNER)  // "bg-emerald-50"
getLevelColor("emerald")                        // "from-emerald-400 to-emerald-600"
```

### Connect to Database (Next Steps)

Create `src/lib/db.ts`:
```typescript
// Example with Prisma
import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

// Get user progress
export async function getUserProgress(userId: string) {
  return await prisma.userProgress.findMany({
    where: { userId },
    include: { lesson: true },
  });
}
```

Then use in pages/components:
```typescript
import { getUserProgress } from '@/lib/db';

export default async function LearnPage() {
  const progress = await getUserProgress(userId);
  // Use progress data
}
```

## Component Patterns

### Server Component (Default)
```typescript
// src/app/page.tsx
import { Component } from '@/components/...';

export default function Page() {
  // No hooks, no event handlers, can fetch data
  return <Component />;
}
```

### Client Component (With Interactivity)
```typescript
// src/components/interactive.tsx
"use client";

import { useState } from 'react';

export function Interactive() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

## Styling Patterns

### Difficulty-Based Colors
```tsx
<span className={getDifficultyColor(lesson.difficulty)}>
  {lesson.difficulty}
</span>
<div className={getDifficultyBgColor(lesson.difficulty)}>
  Content
</div>
```

### Responsive Layout
```tsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  {/* Cards scale: 1 col mobile, 2 md, 3 lg */}
</div>
```

### Progress Ring
```tsx
import { ProgressRing } from '@/components/ui/progress-ring';

<ProgressRing 
  progress={75}        // 0-100
  size={100}          // diameter
  color="from-blue-400 to-blue-600"
/>
```

## Import Patterns

Always use path alias `@/`:
```typescript
// ✅ Correct
import { Level } from '@/types';
import { LevelMap } from '@/components/learning/level-map';
import { calculateXP } from '@/lib/utils';
import { LEVELS_CONFIG } from '@/config/exercises';

// ❌ Avoid relative imports
import { Level } from '../../../../types';
```

## Testing Pattern

```typescript
// To test a utility function
import { calculateXP, formatTime } from '@/lib/utils';
import { DifficultyLevel } from '@/types';

console.log(calculateXP(95, DifficultyLevel.ADVANCED)); // Should be ~285
console.log(formatTime(300)); // Should be "5m"
```

## Environment Variables (Future)

Create `.env.local`:
```bash
# AI Integration
OLLAMA_API_URL=http://localhost:11434
HUGGINGFACE_API_KEY=hf_xxxxx
TOGETHER_API_KEY=xxxxx

# Database (when added)
DATABASE_URL=postgresql://...

# Auth (when added)
NEXTAUTH_SECRET=xxxxx
NEXTAUTH_URL=http://localhost:3000
```

## Debugging Tips

### Enable detailed logging in components
```typescript
console.log('User progress:', userProgress);
console.log('Level data:', levels);
console.log('Calculated XP:', calculateXP(score, difficulty));
```

### Inspect component props
```typescript
export function MyComponent(props: Props) {
  console.log('Props received:', props);
  return (...);
}
```

### Check type safety
```bash
# Run TypeScript check
npx tsc --noEmit
```

## Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| Import fails with `@/` | Path alias misconfigured | Check `tsconfig.json` paths |
| Component won't render | Missing `"use client"` | Add at top if using hooks |
| Styling not working | Missing Tailwind import | Check `src/app/globals.css` |
| Type errors | Missing type import | Import from `@/types` |

---

**Questions?** Check `.github/copilot-instructions.md` for architectural details or `PROJECT_SETUP.md` for overview.
