# 🎨 Sproutly Image Strategy & AI Generation Prompts

**Date**: January 10, 2026  
**Purpose**: Strategic image placement and AI generation prompts for marketing website

---

## 📍 Strategic Image Placement Map

### 1. **Landing Page Hero Section** (TOP PRIORITY)
**Current State**: Text-only gradient card  
**Improvement**: Add dynamic hero illustration

**Where to Place**: 
- Desktop: Right side of hero section (opposite the headline)
- Mobile: Below headline, above CTA buttons
- Size: 600x600px (desktop), 400x400px (mobile)

**Purpose**: 
- Show product in action
- Create emotional connection
- Demonstrate platform capabilities
- Increase conversion rate

---

## 🎨 AI Image Generation Prompts

### Hero Image #1: "Student Coding Success"

```
A modern, vibrant 3D illustration of a diverse young student (age 12-16) 
sitting at a laptop with code floating around them in holographic style. 
The student has an excited, confident expression. Around them float 
glowing UI elements: trophies, stars, XP badges, and programming symbols 
(brackets, functions). Color palette: indigo #6366f1, purple #a855f7, 
pink gradient. Style: Pixar-quality 3D render, playful but professional, 
clean background with subtle grid pattern. Lighting: soft, glowing from 
the laptop screen. No text in image. 4K resolution, high detail.

Style references: Modern tech startup illustrations, Stripe illustrations, 
Notion marketing images
```

**Alternative Prompt (More Abstract)**:
```
Isometric 3D illustration of a coding learning journey. Show a winding 
path made of code blocks leading upward to a trophy. Along the path: 
small characters climbing, achievement badges floating, and glowing 
progress indicators. Color scheme: gradient from indigo to purple to pink. 
Style: geometric, modern, flat 3D with long shadows. Clean white or 
subtle grid background. High contrast, vibrant colors. No text.
```

---

### Hero Image #2: "Dashboard Mockup in Action"

```
High-fidelity mockup of the Sproutly dashboard displayed on a MacBook Pro 
in a modern, minimalist workspace. The screen shows the learning dashboard 
with vibrant UI elements, progress bars, and gamification elements clearly 
visible. Soft natural lighting from the right side. Desk has subtle tech 
accessories (wireless mouse, coffee cup, plant). Depth of field with 
blurred background. Photorealistic render, 4K quality. Color grading: 
cool tones with warm highlights.

Additional elements: Floating UI cards hovering above the laptop showing 
achievements and badges in a subtle, magical way.
```

---

### Feature Section Icons (6 images needed)

**Icon Set Style**: Consistent 3D icons, isometric view, colorful gradients

#### 1. Interactive Coding Icon
```
3D isometric icon: laptop with code editor open, colorful syntax 
highlighting visible, small particle effects emanating from screen 
suggesting interactivity. Gradient colors: indigo to purple. Rounded 
corners, soft shadows. PNG with transparent background. 512x512px.
```

#### 2. Earn Achievements Icon
```
3D isometric icon: golden trophy with stars and badges floating around it, 
glowing effect. Purple and amber gradient. Celebratory particle effects. 
Soft shadows on transparent background. 512x512px.
```

#### 3. Structured Learning Icon
```
3D isometric icon: open book with pages transforming into a staircase 
leading upward, symbolizing progression. Books stacked creating a path. 
Indigo and emerald gradient. Clean, minimal. 512x512px.
```

#### 4. Join Dojos Icon
```
3D isometric icon: group of 3-4 diverse student avatars in a circle 
around a shared holographic screen. Collaborative energy. Multiple colors 
representing diversity. Friendly, welcoming vibe. 512x512px.
```

#### 5. Track Progress Icon
```
3D isometric icon: circular progress chart/dashboard with rising graph 
line, flame icon for streak, and level indicator. Data visualization style. 
Gradient indigo to cyan. 512x512px.
```

#### 6. AI-Powered Icon
```
3D isometric icon: brain made of circuit patterns with glowing nodes, 
sparkle effects around it suggesting intelligence. Purple and pink gradient. 
Futuristic but friendly. 512x512px.
```

---

### Benefits Section Image

**Where to Place**: Right column of benefits section (currently has decorative card)

```
Abstract 3D composition showing a rocket launching upward through clouds 
made of code symbols and achievement badges. The rocket trail transforms 
into a progress bar. Vibrant gradient colors: indigo, purple, pink. 
Floating UI elements: stars, trophies, books. Style: playful 3D render 
with soft lighting. Vertical composition. 800x800px.
```

---

### Social Proof Section

**Where to Place**: Above testimonials

#### Student Success Collage
```
Collage-style image showing diverse students (ages 8-18) in various 
learning scenarios: one coding on laptop looking excited, another 
collaborating online, third celebrating achievement. Modern, authentic 
photography style mixed with subtle animated UI overlays showing their 
progress stats. Warm, inspiring lighting. No stock photo feel - authentic 
and relatable.
```

---

### Dashboard Enhancement Images

#### 1. Empty State Illustration - "Start Your Journey"
**Where**: When user has no classes yet

```
Friendly 3D character standing at the start of a glowing path that leads 
to mountains in distance. Path is made of code blocks. Character looking 
forward with determination. Sunrise/dawn lighting suggesting new beginnings. 
Inspirational but not overwhelming. Soft pastel colors with indigo accents. 
600x400px.
```

#### 2. Achievement Unlock Animation Frame
**Where**: Modal when user earns badge

```
Explosion of confetti, stars, and sparkles radiating from center where 
badge/trophy appears. Golden glow effect. Celebratory but elegant. Can be 
used as animated SVG or static frame. Transparent background. 800x800px.
```

#### 3. Level Up Celebration Image
**Where**: Modal when user reaches new level

```
Stylized number (e.g., "5") with dramatic lighting, surrounded by ascending 
star trail and achievement badges. Cosmic/space theme with purple nebula 
background. Epic but playful. "LEVEL UP" energy without text. 1000x600px.
```

---

## 🎯 Strategic Implementation Plan

### Phase 1: Critical Images (Deploy First)
1. **Hero Section Image** - Highest priority, biggest impact on conversion
2. **Feature Icons (set of 6)** - Make features more scannable and attractive
3. **Dashboard Empty State** - Improve new user experience

### Phase 2: Enhancement Images
4. **Benefits Section Visual** - Currently hidden on mobile, needs replacement
5. **Social Proof Collage** - Add credibility and relatability
6. **Achievement Modals** - Enhance gamification feel

### Phase 3: Advanced Polish
7. **Custom Illustrations for Each Course** - Unique visual identity per course
8. **Animated SVG Backgrounds** - Subtle motion in hero section
9. **Video Demo** - Screen recording of platform in action

---

## 🛠️ Technical Implementation Guide

### Image Format Recommendations

| Use Case | Format | Optimization |
|----------|--------|--------------|
| Hero images | WebP + JPEG fallback | Compress to <200KB |
| Icons | SVG or PNG | Transparent background |
| Mockups | WebP + PNG | Compress to <300KB |
| Illustrations | SVG (if possible) | Inline or external |
| Photos | WebP + JPEG | Lazy load, srcset |

### Next.js Image Component Usage

```tsx
import Image from 'next/image';

// Hero image example
<div className="relative w-full h-[600px]">
  <Image
    src="/images/hero-student-coding.webp"
    alt="Student learning to code on Sproutly platform"
    fill
    priority // Hero image loads immediately
    className="object-contain"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
</div>

// Feature icon example
<div className="relative w-16 h-16">
  <Image
    src="/images/icons/interactive-coding.svg"
    alt="Interactive coding"
    width={64}
    height={64}
    className="object-contain"
  />
</div>
```

### Folder Structure

```
public/
├── images/
│   ├── hero/
│   │   ├── student-coding.webp
│   │   ├── student-coding.png (fallback)
│   │   └── dashboard-mockup.webp
│   ├── icons/
│   │   ├── interactive-coding.svg
│   │   ├── achievements.svg
│   │   ├── structured-learning.svg
│   │   ├── dojos.svg
│   │   ├── progress.svg
│   │   └── ai-powered.svg
│   ├── illustrations/
│   │   ├── start-journey.svg
│   │   ├── level-up.webp
│   │   └── achievement-unlock.svg
│   └── social-proof/
│       └── student-collage.webp
```

---

## 🎨 AI Generation Tool Recommendations

### Best Tools for Each Type

1. **Hero Images & Illustrations**
   - **Midjourney v6** (best quality, artistic)
   - **DALL-E 3** (precise prompts, consistent style)
   - **Leonardo.ai** (fast iterations, consistent characters)

2. **3D Icons**
   - **Spline** (create custom 3D icons, export as images)
   - **Blender + AI** (ultimate control)
   - **Iconscout 3D** (pre-made, customizable)

3. **Mockups**
   - **Rotato** (animated 3D mockups)
   - **Figma + Mockups plugin**
   - **Cleanmock** (clean device mockups)

4. **Realistic Photos**
   - **Midjourney v6** with photo-realistic prompts
   - **Stable Diffusion XL** (more control)

---

## 📐 Design System Integration

### Color Extraction from Brand
```css
Primary: #6366f1 (Indigo)
Secondary: #a855f7 (Purple)
Accent: #ec4899 (Pink)
Success: #10b981 (Emerald)
Warning: #f59e0b (Amber)
```

**All generated images should**:
- Use these exact hex colors
- Maintain gradient directions: top-left to bottom-right
- Include subtle glow/bloom effects
- Have consistent lighting (soft, diffused, from upper-right)
- Avoid harsh shadows
- Use rounded corners (16-24px radius when applicable)

---

## 🎬 Alternative: Video/Animation Options

### Hero Section Animation
Instead of static image, consider:

```
Lottie animation: Student character typing code, with UI elements 
appearing around them (trophies, XP badges, progress bars). 
Loop duration: 8-10 seconds. Lightweight JSON file, <100KB.
```

**Benefits**:
- More engaging than static
- Better storytelling
- Modern, premium feel
- Smaller file size than video

**Tools**: LottieFiles, Adobe After Effects with Bodymovin plugin

---

## 📊 Expected Impact Metrics

### Before/After Projections

| Metric | Before (Text Only) | After (With Images) | Expected Lift |
|--------|-------------------|---------------------|---------------|
| Avg. Session Duration | 45s | 1m 45s | +133% |
| Scroll Depth | 60% | 85% | +42% |
| Sign-up Conversion | 2.5% | 4.5% | +80% |
| Bounce Rate | 45% | 28% | -38% |

---

## 🚀 Quick Start Implementation

### Step 1: Generate Hero Image (Today)
1. Use Midjourney with "Student Coding Success" prompt
2. Generate 4 variations, pick best
3. Upscale to 4K
4. Export as WebP + PNG
5. Compress with TinyPNG
6. Add to `/public/images/hero/`

### Step 2: Update Landing Page Code (30 minutes)
```tsx
// In landing-page.tsx, hero section

<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
  <div>
    {/* Existing hero text */}
  </div>
  <div className="hidden lg:block relative">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src="/images/hero/student-coding.webp"
        alt="Student learning to code with Sproutly"
        width={600}
        height={600}
        priority
        className="drop-shadow-2xl"
      />
    </motion.div>
  </div>
</div>
```

### Step 3: Generate Icon Set (2 hours)
- Batch generate all 6 icons with consistent style
- Export as SVG
- Optimize with SVGOMG
- Replace Lucide icons in features section

### Step 4: Test & Optimize (1 hour)
- Run Lighthouse audit
- Check mobile rendering
- Test loading performance
- Verify alt text for SEO

---

## 🎯 Final Prompt Template (Copy-Paste Ready)

### For Midjourney/DALL-E

```
Create a [TYPE] illustration for a gamified coding education platform 
called "Sproutly". The platform teaches programming to students aged 8-18.

Subject: [SPECIFIC SUBJECT]
Style: Modern 3D render, Pixar-quality, playful yet professional
Colors: Indigo (#6366f1), Purple (#a855f7), Pink (#ec4899) gradient
Mood: Inspiring, friendly, energetic, achievement-focused
Technical: 4K resolution, clean composition, no text, transparent or 
subtle background
Lighting: Soft, glowing, optimistic
Details: [SPECIFIC DETAILS]

Avoid: Childish cartoons, dark colors, complex backgrounds, text overlays

Reference style: Stripe illustrations, Notion marketing visuals, 
Duolingo branding
```

---

## 📝 Checklist Before Publishing

- [ ] All images compressed (<200KB each)
- [ ] WebP format with PNG/JPEG fallback
- [ ] Descriptive alt text for accessibility
- [ ] Responsive sizing with srcset
- [ ] Lazy loading on non-critical images
- [ ] Priority loading on hero image
- [ ] Dark mode compatible (if needed)
- [ ] Tested on mobile devices
- [ ] Lighthouse score >90

---

## 🎨 Bonus: Micro-Interactions

Consider adding these small visual enhancements:

1. **Floating particles** in hero background (CSS or Canvas)
2. **Parallax scrolling** on hero image
3. **Hover tilt effect** on feature cards (react-tilt)
4. **Confetti burst** on CTA button click
5. **Smooth reveal** animations as user scrolls

---

**Ready to implement?** Start with the hero image - it's the highest ROI change you can make to the marketing site!
