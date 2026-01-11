# LLM Evaluation Prompt for Sproutly Learning Platform

## Context

You are evaluating **Sproutly**, a modern gamified coding education platform designed to teach programming to students aged 8-18. The platform transforms coding education into an engaging adventure with XP points, achievements, streaks, and competitive leaderboards.

---

## Current Technology Stack

### Frontend
- **Next.js 16.0.8** - React 19 with App Router and Turbopack
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling with custom design system
- **Framer Motion 12.24.12** - Animations with spring physics
- **Recharts 2.x** - Data visualization library
- **Shadcn UI** - Component library for consistent design

### Backend & Services
- **Convex** - Real-time backend with reactive queries
- **Clerk** - Authentication and user management
- **Vercel** - Deployment platform

### Design Philosophy
- **Glassmorphism Aesthetic** - Modern 2026 design with backdrop-blur effects, semi-transparent surfaces
- **Bento Grid Layout** - 12-column responsive grid system with tight spacing
- **Magnetic Hover Effects** - Spring physics interactions (damping 15, stiffness 150, 0.1x pull strength)
- **Color Palette** - Indigo (#6366f1) to Purple (#8b5cf6) gradients on slate-950 background
- **Typography** - Variable font weights, font-black for emphasis
- **Mobile-First** - Responsive with lg: breakpoints

---

## Current Feature Set

### Core Features
1. **Gamification System**
   - XP/Level progression (1000 XP per level)
   - Daily streak tracking with flame badges
   - 12 unique achievements with locked/unlocked states
   - Global leaderboard with top players

2. **Learning Content**
   - Junior Track (ages 8-12) and Senior Track (ages 13+)
   - Python programming courses
   - Interactive code playground
   - Pattern matching games
   - Block puzzle quizzes
   - Quiz games

3. **Dojo Classes** (Virtual Classrooms)
   - Teachers create classes with unique codes
   - Students join and compete on class leaderboards
   - Teachers award points and track progress

4. **Multilingual Support**
   - English (default)
   - Vietnamese (Tiếng Việt)
   - Polish (Polski)
   - UI translates, code examples stay in English

5. **User Roles**
   - Students (self-paced learning)
   - Teachers (class management)
   - Admins (user access control)

---

## Recently Completed Redesign (2026 Modern Aesthetic)

### Pages Updated
1. **Learn/Dashboard Page** (`/learn`)
   - Bento Grid layout with hero welcome card
   - Radial XP progress chart with gradient
   - 4 stat cards (Total XP, Lessons, Streak, Level) with magnetic hover
   - Mini learning path showing 3 classes with progress bars
   - Compact leaderboard (top 5 players only)
   - Fully translated

2. **Profile Page** (`/profile`)
   - Compacted from scrolling layout to single-screen Bento Grid
   - XP radial progress visualization
   - 6 achievement badges (reduced from 8)
   - 4 stat cards with magnetic hover
   - Quick actions menu
   - Fully translated

3. **Achievements Page** (`/profile/achievements`)
   - NEW dedicated page showing all 12 achievements
   - Locked/unlocked states with grayscale + lock icons
   - Trophy checkmark badges on unlocked achievements
   - Progress tracking (X/12 unlocked with percentage)
   - Individual translations for each achievement
   - Fully translated

### Design Components Established
```typescript
// GlassCard - Reusable glassmorphism wrapper
backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl

// StatCard - Magnetic hover stat display
w-10 h-10 rounded-xl bg-linear-to-br ${gradient}
text-2xl font-black text-white
text-xs text-slate-400

// MagneticBadge - Spring physics hover effect
useMotionValue + useSpring with damping 15, stiffness 150

// Responsive Grid
grid grid-cols-12 gap-3 lg:gap-4
```

---

## Pages Still Using Old Design (Need Evaluation)

### 1. Games Page (`/games`)
**Current Issues:**
- Unknown current design state
- May not match new glassmorphism aesthetic
- Needs Bento Grid layout integration
- Missing magnetic hover effects
- Translation status unknown

### 2. Admin Page (`/admin`)
**Current Issues:**
- User management interface may be outdated
- Needs modern glassmorphism styling
- Should maintain admin functionality while improving UX
- Missing data visualization for admin metrics
- Translation status unknown

### 3. Classes Page (`/classes`)
**Status:** Unknown, needs evaluation

### 4. Courses Page (`/courses`)
**Status:** Unknown, needs evaluation

### 5. Settings Page (`/settings`)
**Status:** Unknown, needs evaluation

### 6. Individual Lesson Pages (`/lesson/[id]`)
**Status:** Unknown, needs evaluation

### 7. Individual Class Pages (`/classes/[id]`)
**Status:** Unknown, needs evaluation

### 8. Dojo Pages (`/dojo/[id]`, `/dojo/join`)
**Status:** Unknown, needs evaluation

### 9. Teacher Dashboard (`/teacher`)
**Status:** Unknown, needs evaluation

### 10. Subscribe Page (`/subscribe`)
**Status:** Unknown, needs evaluation

---

## Your Task: Comprehensive Evaluation & Upgrade Suggestions

### 1. Design Consistency Analysis
**Evaluate:**
- Which pages match the new glassmorphism aesthetic?
- Which pages feel outdated or inconsistent?
- Are there visual hierarchy issues?
- Is the color palette consistent throughout?
- Are hover states and interactions consistent?

**Suggest:**
- Pages that urgently need redesign
- Design patterns that should be replicated
- Any missing glassmorphism effects
- Improvements to magnetic hover interactions

### 2. User Experience (UX) Improvements
**Evaluate:**
- Navigation flow between pages
- Information architecture
- Onboarding experience for new students
- Teacher workflow efficiency
- Mobile responsiveness across all pages
- Loading states and error handling
- Empty states (no classes, no progress, etc.)

**Suggest:**
- Navigation improvements
- Onboarding tutorials or tooltips
- Streamlined workflows for common tasks
- Better mobile navigation
- Skeleton loaders or better loading indicators
- Engaging empty states

### 3. Feature Enhancements
**Evaluate Current Gaps:**
- Social features (friends, chat, collaboration)
- Advanced progress tracking (time-based charts, skill trees)
- Personalization (themes, avatars, customization)
- Notifications system
- Search functionality
- Filtering and sorting options
- Accessibility features (keyboard navigation, screen readers)

**Suggest:**
- 5-10 new features that align with the educational mission
- Priority ranking (must-have vs. nice-to-have)
- Technical feasibility with current stack
- Features that increase student engagement
- Features that help teachers manage classes better

### 4. Technical Improvements
**Evaluate:**
- Performance optimization opportunities
- Code organization and reusability
- State management patterns
- Error handling
- Data fetching strategies
- Build time optimization
- Bundle size considerations

**Suggest:**
- Refactoring opportunities
- New libraries or tools to adopt
- Performance optimizations
- Better error boundaries
- Improved caching strategies

### 5. Content & Pedagogy
**Evaluate:**
- Course structure and progression
- Difficulty curve
- Exercise variety
- Feedback mechanisms
- Learning analytics
- Motivation systems

**Suggest:**
- Additional course types or tracks
- New exercise formats
- Improved feedback systems
- Better learning analytics for students and teachers
- Gamification improvements

### 6. Monetization & Growth
**Evaluate:**
- Current Pro subscription model
- Value proposition clarity
- Conversion funnel
- Pricing strategy
- Viral/referral mechanisms

**Suggest:**
- Pricing model improvements
- Features to drive Pro subscriptions
- Referral or sharing incentives
- Marketing page improvements
- Free trial or freemium adjustments

### 7. Accessibility & Inclusivity
**Evaluate:**
- Color contrast ratios (WCAG compliance)
- Keyboard navigation support
- Screen reader compatibility
- Text sizing and readability
- Alternative input methods
- Support for learning differences (dyslexia, ADHD, etc.)

**Suggest:**
- Accessibility improvements
- Inclusive design considerations
- Text-to-speech integration
- Dyslexia-friendly font options
- Adjustable animation speeds

### 8. Internationalization Expansion
**Current:** English, Vietnamese, Polish
**Evaluate:**
- Translation completeness
- RTL language support preparedness
- Cultural adaptations needed
- Content localization beyond UI text

**Suggest:**
- Next priority languages (Spanish, French, Mandarin?)
- RTL layout preparations
- Cultural customizations
- Content translation strategies

### 9. Security & Privacy
**Evaluate:**
- Student data protection
- COPPA/GDPR compliance
- Teacher-student boundaries
- Content moderation (if user-generated)
- Session management

**Suggest:**
- Privacy policy improvements
- Parental consent workflows
- Data retention policies
- Security enhancements

### 10. Analytics & Insights
**Evaluate:**
- What metrics are currently tracked?
- Student progress visibility
- Teacher insights dashboard
- Platform-wide analytics for admins

**Suggest:**
- Key metrics to track
- Dashboards for different user roles
- Predictive analytics (identify struggling students)
- A/B testing infrastructure
- Heatmaps or user behavior tracking

---

## Output Format Requested

Please structure your response as follows:

### Part 1: Overall Assessment (200-300 words)
- Overall impression of the platform
- Biggest strengths
- Most critical weaknesses
- Design maturity level (1-10)

### Part 2: Priority Upgrades (Top 5)
For each upgrade:
1. **Name**: Clear title
2. **Category**: (Design/UX/Feature/Technical/Content)
3. **Priority**: (Critical/High/Medium)
4. **Impact**: (High/Medium/Low)
5. **Effort**: (Small/Medium/Large)
6. **Description**: 2-3 sentences explaining the upgrade
7. **Implementation Notes**: Technical approach or key considerations

### Part 3: Quick Wins (Easy Improvements)
List 5-10 small changes that can be done quickly but have noticeable impact.

### Part 4: Long-Term Vision
3-5 major features or improvements that would take months but transform the platform.

### Part 5: Design Mockup Suggestions
Describe 2-3 specific page redesigns with:
- Layout changes
- Color/style adjustments
- New components needed
- Interactive elements

### Part 6: Competitive Analysis
- How does Sproutly compare to platforms like Codecademy, Khan Academy, Scratch, or Duolingo?
- What unique advantages does it have?
- What are competitors doing better?

---

## Important Context

### Design Philosophy to Maintain
- **Fun & Engaging**: Education should feel like gaming
- **Clear Progress**: Students always know where they are and what's next
- **Rewarding**: Frequent positive feedback and celebrations
- **Accessible**: Works for 8-year-olds and 18-year-olds
- **Modern**: Cutting-edge design that appeals to Gen Alpha/Gen Z

### Technical Constraints
- Must work with Convex (can't switch backend)
- Must work with Clerk (authentication locked in)
- Next.js 16 / React 19 only
- Budget-conscious (avoid expensive third-party services)
- Need to maintain current feature parity

### Target Metrics to Improve
- Daily active users (DAU)
- Lesson completion rate
- Average session duration
- Streak retention (day 7, day 30)
- Pro subscription conversion rate
- Teacher adoption in schools

---

## Evaluation Guidelines

Be **honest and critical** - don't hold back on weaknesses.
Be **specific** - provide actionable suggestions, not vague advice.
Be **realistic** - consider technical feasibility and effort.
Be **user-focused** - prioritize what helps students learn better.
Be **creative** - suggest innovative features that differentiate Sproutly.

Think like:
- A product designer evaluating UX
- A frontend engineer assessing technical implementation
- An educator evaluating pedagogical effectiveness
- A growth marketer looking for conversion opportunities
- An accessibility expert ensuring inclusivity

---

## Additional Resources

Explore the codebase at:
- Design system: `/src/lib/i18n.ts` (translations)
- Components: `/src/components/`
- Pages: `/src/app/`
- Database schema: `/convex/schema.ts`
- Recent redesigns: `/src/app/learn/page.tsx`, `/src/app/profile/page.tsx`, `/src/app/profile/achievements/page.tsx`

---

**Begin your comprehensive evaluation now. Focus on being thorough, specific, and actionable. Help make Sproutly the best coding education platform for students worldwide.**
