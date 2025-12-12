# AI Coding Agent Instructions - LearnPath

## Project Overview
**LearnPath** is a web-based English and IT skills learning platform with horizontal level progression, AI-powered exercises, and gamified learning. Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and modern web patterns.

## Architecture & Directory Structure

### Project Layout
```
src/
├── app/                 # Next.js 15 App Router routes
│   ├── layout.tsx      # Root layout with Navbar
│   ├── page.tsx        # Landing page
│   ├── globals.css     # Tailwind imports and global styles
│   ├── learn/          # Learning path with level map
│   ├── lesson/[id]/    # Individual lesson details
│   └── profile/        # User profile and stats
├── components/         # Reusable React components
│   ├── layout/         # Layout components (Navbar, etc.)
│   ├── learning/       # Learning-specific components
│   │   ├── level-map.tsx      # Horizontal scrolling level visualization
│   │   ├── level-node.tsx     # Individual level with progress ring
│   │   └── lesson-card.tsx    # Lesson card with status
│   ├── exercises/      # Exercise-related components
│   └── ui/            # Generic UI components (ProgressRing, etc.)
├── lib/               # Utilities and helpers
│   ├── ai.ts         # AI integration (Ollama, HuggingFace, Together.ai)
│   └── utils.ts      # General utilities (XP calc, formatting, etc.)
├── types/            # TypeScript type definitions
│   └── index.ts      # Core types (Exercise, Lesson, Level, User, etc.)
└── config/           # Configuration and constants
    └── exercises.ts  # Exercise types, levels, lessons, badges

tsconfig.json          # Path alias @/* → ./src/*
```

### Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5 (strict mode)
- **UI Framework**: React 19 with Server/Client components
- **Styling**: Tailwind CSS v4 with PostCSS
- **AI Integration**: Support for Ollama, Hugging Face, Together.ai (open-source LLMs)
- **Fonts**: Geist (sans + mono via next/font)

## Core Features & Architecture

### 1. Horizontal Level Progression (LevelMap Component)
- **Location**: `src/components/learning/level-map.tsx`
- **Features**:
  - Canvas-based SVG connections between levels
  - Horizontal scrolling with snap-scroll cards
  - Progress rings showing completion percentage
  - Sequential unlock system (level N unlocks when N-1 is 100% complete)
  - Expandable level nodes showing lessons within
- **Usage**:
  ```tsx
  <LevelMap 
    levels={levelsWithLessons}
    userProgress={userProgress}
    onLevelClick={handleClick}
    onLessonClick={handleLessonClick}
  />
  ```

### 2. Lesson System
- **Lesson Structure**: `src/types/index.ts`
  - Multiple exercises per lesson
  - Difficulty levels: BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
  - Estimated duration for planning
  - Locked/available/in-progress/completed states
  - Sequential unlock by order

### 3. AI-Powered Exercises
- **Integration**: `src/lib/ai.ts`
- **Supported LLMs**:
  - **Ollama** (local): `http://localhost:11434`
  - **Hugging Face**: via API with `HUGGINGFACE_API_KEY`
  - **Together.ai**: via API with `TOGETHER_API_KEY`
- **Prompt Generation**:
  ```ts
  generateExercisePrompt(topic, difficulty, exerciseType, count)
  generateLessonPlanPrompt(topic, difficulty)
  generateVocabularyPrompt(topic, count)
  generateCodeChallengePrompt(topic, difficulty, language)
  ```
- **Exercise Types**:
  - Multiple Choice
  - Fill in the Blank
  - Matching
  - Essay
  - Code Challenge
  - Dialogue Practice

### 4. Gamification System
- **User Stats** (`UserStats` type):
  - Total XP (experience points)
  - Current level (1-8)
  - Completed lessons/exercises count
  - Streak counter (consecutive days)
  - Average score (percentage)
  - Badge collection
- **Badges** (`src/config/exercises.ts`):
  - First Lesson, Perfect Score, Streak milestones, Level Master
  - Icon-based visual display
- **XP Calculation**: `calculateXP(score, difficulty)` scales by difficulty multiplier

### 5. Data Persistence (Future)
- **Database Schema Types** in `src/types/index.ts`:
  - `UserProgressDatabase`: Track lesson progress
  - `ExerciseDatabase`: Store exercise content
  - `LessonDatabase`: Lesson metadata
  - `LevelDatabase`: Level structure
- **Current**: Mock data in components; ready for Prisma/Supabase integration

## Development Patterns

### Component Structure
1. **Server Components** (default): Use for static content, layouts
2. **Client Components** (`"use client"`): For interactivity, hooks
   - All `learning/` components are client-rendered (state, navigation)
   - Navbar is client-rendered (usePathname)
   
### Styling Conventions
- **Utility-First**: Compose Tailwind classes in `className`
- **Color Palette**:
  - Difficulty: emerald (beginner), blue (intermediate), orange (advanced), red (expert)
  - Gradients: `from-[color]-400 to-[color]-600`
- **Responsive**: Mobile-first with `sm:`, `md:`, `lg:` prefixes
- **Shadows**: `shadow-sm`, `shadow-lg`, `shadow-xl` for card hierarchy

### Progress Tracking
- `LessonStatus` enum: LOCKED, AVAILABLE, IN_PROGRESS, COMPLETED
- Helper: `getLessonStatus(isCompleted, isUnlocked)` in `lib/utils.ts`
- Lock logic: First lesson always available; subsequent lessons unlock sequentially

### Navigation
- Path alias: `@/` imports from `src/` (e.g., `@/components/learning/level-map`)
- Route structure follows content hierarchy:
  - `/` → Landing
  - `/learn` → Level map view
  - `/lesson/[id]` → Lesson details
  - `/profile` → User stats & achievements

## Key Development Workflows

### Build & Run
```bash
npm run dev      # Start Next.js dev server (port 3000)
npm run build    # Production build
npm run start    # Run production server
npm run lint     # ESLint check (configured with next/core-web-vitals)
```

### Adding a New Exercise Type
1. Add enum to `ExerciseType` in `src/types/index.ts`
2. Add config in `EXERCISE_TYPE_CONFIG` in `src/config/exercises.ts`
3. Create prompt generator in `src/lib/ai.ts` (if needed)
4. Create component in `src/components/exercises/[type].tsx`

### Creating AI-Generated Content
```ts
import { generateExercisesWithAI } from '@/lib/ai';

const exercises = await generateExercisesWithAI(
  generateExercisePrompt('Variables', 'beginner', 'multiple-choice'),
  AI_MODELS.OLLAMA, // or HUGGINGFACE, TOGETHER
  'mistral' // model name
);
```

### Adding a New Level
1. Add to `LEVELS_CONFIG` in `src/config/exercises.ts`
2. Add lessons to `LESSONS_CONFIG` with matching `levelId`
3. Update unlock criteria if needed
4. Adjust position for horizontal layout

## Type Safety & Validation

### Core Types
- `Exercise`: Individual exercise with content & metadata
- `Lesson`: Groups exercises, has difficulty & duration
- `Level`: Groups lessons, has progression position
- `UserProgress`: Tracks lesson status per user
- `AIExerciseResponse`: Validated AI response format

### Validation Functions
- `validateExercise(exercise)`: Check structure
- `parseExerciseResponse(response)`: JSON parsing with fallback
- Type guards: Use TypeScript's type narrowing for safety

## AI Integration Details

### Environment Variables (Optional)
```bash
OLLAMA_API_URL=http://localhost:11434  # Default Ollama endpoint
HUGGINGFACE_API_KEY=hf_xxxxx           # For HF Inference
TOGETHER_API_KEY=xxxxx                 # For Together.ai
```

### Response Format (Expected JSON)
```json
{
  "exercises": [
    {
      "type": "multiple-choice",
      "title": "Understanding Variables",
      "description": "Test your knowledge",
      "content": {
        "question": "What is a variable?",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": "A"
      },
      "hints": ["Hint 1", "Hint 2"],
      "difficulty": "beginner"
    }
  ]
}
```

## Common Tasks

### Creating a New Route/Page
1. Create directory in `src/app/[route-name]/`
2. Add `page.tsx` (and `layout.tsx` if needed)
3. Use path alias imports: `@/components`, `@/types`, `@/lib`
4. Server component by default; add `"use client"` for interactivity

### Updating Level Progress UI
- `LevelMap` accepts `userProgress: Record<string, LessonStatus>`
- `LevelNode` calculates progress percentage from lesson completion
- `ProgressRing` component shows circular progress visualization

### Styling a New Component
- Use `getDifficultyColor()` / `getDifficultyBgColor()` for consistency
- Leverage `formatTime()` for duration display
- Use gradient color classes from `getLevelColor()`

## Conventions to Preserve

- **Always use path alias** `@/` for imports (configured in tsconfig.json)
- **Client component pattern**: Use `"use client"` only when hooks/interactivity needed
- **Type-first approach**: Define types before implementation
- **Tailwind-only styling**: No CSS Modules or styled-components
- **Mobile-first design**: Style for small screens first, then add breakpoints
- **Composition over inheritance**: Build UIs from small, reusable components

---

**Last Updated**: December 2025  
**Next.js Version**: 15  
**React Version**: 19.2.1  
**Key Dependencies**: Tailwind CSS v4, TypeScript 5, Geist fonts
