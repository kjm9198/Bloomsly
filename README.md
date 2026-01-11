# LearnPath 🚀

**A modern, gamified English & IT skills learning platform with horizontal level progression and AI-powered exercises.**

## ✨ Key Features

- 🎯 **Horizontal Level Progression**: Visual level map with connected nodes and smooth scrolling
- 🤖 **AI-Powered Exercises**: Generate dynamic exercises using open-source LLMs (Ollama, Hugging Face, Together.ai)
- 🎮 **Gamified Learning**: XP system, streaks, badges, and progression tracking
- 🎨 **Custom Visual Design**: Hand-crafted marketing images with professional animations
- 📱 **Web-Only Platform**: Responsive design works on all devices
- ⚡ **Modern Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4
- 🔒 **Sequential Unlocking**: Lock lessons until prerequisites are complete
- 🎭 **Framer Motion Animations**: Smooth, performant animations throughout

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- (Optional) Ollama for local LLM: `ollama run mistral`

### Installation

```bash
# Clone and install
git clone <repo>
cd learning-platform
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build    # Create optimized build
npm start        # Run production server
```

## 📂 Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx         # Landing page
│   ├── learn/           # Level map view
│   ├── lesson/[id]/     # Individual lesson
│   └── profile/         # User dashboard
├── components/          # React components
│   ├── learning/        # LevelMap, LevelNode, LessonCard
│   ├── layout/          # Navbar
│   ├── exercises/       # Exercise components
│   └── ui/             # Generic UI (ProgressRing)
├── lib/                 # Utilities
│   ├── ai.ts           # AI integration
│   └── utils.ts        # Helpers
├── types/              # TypeScript definitions
└── config/             # Constants & configuration
```

## 🎓 How It Works

### Level System
- **8 Progressive Levels** from Beginner to Expert
- **Multiple Lessons** per level with sequential unlocking
- **Progress Tracking** with visual indicators
- **Difficulty Scaling** with XP multipliers

### Exercise Types
- Multiple Choice
- Fill in the Blank
- Matching
- Essay
- Code Challenge
- Dialogue Practice

### User Progression
1. Start at Level 1, Lesson 1
2. Complete exercises to earn XP
3. Unlock next lesson when current is 100% done
4. Unlock next level when all lessons are complete
5. Earn badges and maintain streaks

## 🤖 AI Integration

### Setup Ollama (Local LLM - Free)
```bash
# Install Ollama: https://ollama.ai
ollama pull mistral  # Download the model
ollama serve         # Start server (port 11434)
```

### Using AI for Exercises
```typescript
import { generateExercisesWithAI, generateExercisePrompt } from '@/lib/ai';

const exercises = await generateExercisesWithAI(
  generateExercisePrompt('Variables', 'beginner', 'multiple-choice', 3)
);
```

### Supported LLM Providers
- **Ollama** (local, free): `http://localhost:11434`
- **Hugging Face** (API): Set `HUGGINGFACE_API_KEY`
- **Together.ai** (API): Set `TOGETHER_API_KEY`

## 📖 Documentation

- **[.github/copilot-instructions.md](./.github/copilot-instructions.md)** - Detailed architecture for AI agents
- **[PROJECT_SETUP.md](./PROJECT_SETUP.md)** - Complete feature overview
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Developer quick reference

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Create production build
npm start        # Run production server
npm run lint     # Run ESLint
```

### Stack Details

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15 | React framework with App Router |
| React | 19.2.1 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | v4 | Styling |
| ESLint | 9 | Code quality |

## 🎨 Design

- **Mobile-First Responsive**: Adapts from phones to desktops
- **Accessibility**: Semantic HTML, proper contrast, keyboard navigation
- **Color Scheme**: Difficulty-based colors (emerald → blue → orange → red)
- **Animations**: Smooth SVG progress rings, hover effects
- **Dark Mode Ready**: CSS variables for theme support

## 🔐 Type Safety

All code is **100% TypeScript** with strict mode enabled:
- 40+ core type definitions
- Validated AI responses
- Runtime type checking
- No `any` types

## 📊 Example Content

### Sample Levels
1. **Getting Started** - Introduction to English and IT basics
2. **Variables & Data Types** - Master variables and types
3. **Control Flow** - If statements and loops
4. **Functions & Methods** - Write reusable code
5. **Data Structures** - Arrays, objects, collections
6. **Advanced Concepts** - OOP, async programming
7. **Web Development** - Build with modern frameworks
8. **Real-World Projects** - Professional scenarios

### User Stats Tracked
- Total XP earned
- Current level
- Lessons completed
- Average score
- Daily streak
- Badges earned
- Time invested

## 🔜 Next Steps

### For Database Integration
```typescript
// Use Prisma (recommended)
npm install @prisma/client
npx prisma init
// Update schema.prisma with provided types
```

### For Authentication
```typescript
// Use NextAuth.js
npm install next-auth
// Add auth configuration
```

### For Deployment
```bash
# Deploy to Vercel (recommended for Next.js)
npm i -g vercel
vercel
```

## 📝 Development Workflow

1. **Create new component**: `src/components/[category]/[name].tsx`
2. **Add types**: Update `src/types/index.ts`
3. **Configure**: Add to `src/config/exercises.ts`
4. **Create route**: Add to `src/app/[route]/page.tsx`
5. **Test**: Run `npm run dev` and navigate

**Pro Tip**: Use path alias `@/` for all imports:
```typescript
import { Level } from '@/types';                    // ✅
import { calculateXP } from '@/lib/utils';         // ✅
import { LevelMap } from '@/components/learning/level-map'; // ✅
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Tailwind styles not working | Check `src/app/globals.css` is imported in layout |
| Type errors on imports | Ensure `@/` path alias in `tsconfig.json` |
| Component won't render | Add `"use client"` if using React hooks |
| AI not working | Start Ollama: `ollama serve` |

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For questions or issues:
- Check documentation in `.github/copilot-instructions.md`
- Review `DEVELOPMENT.md` for patterns
- Open an issue on GitHub

---

**Happy Learning! 🎓** Start at [http://localhost:3000](http://localhost:3000) after running `npm run dev`.
