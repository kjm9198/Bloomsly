# Block-Runner Mobile Layout & Physics Proposal

## 1. Mobile Experience: "Stack & Snap" Strategy
Dragging complex logic blocks on a small smartphone screen is notoriously frustrating. Fingers obscure the drop zone, and scrolling while dragging is glitchy. 

**Our Solution: Hybrid Interaction Model**
- **Desktop:** Traditional Drag-and-Drop.
- **Mobile:** "Tap-to-Queue" (Cart Metaphor).

### Mobile Layout Specification (Portrait Mode)
**1. The Execution HUD (Top 35% - Fixed)**
- A "sticky" glassmorphism panel at the top.
- Contains the "Connection Slots" (where blocks go).
- **Visual:** Horizontal scrollable rail.
- **Action:** Tapping a slot highlights it; next tapped block goes there.

**2. The Parts Depot (Bottom 65% - Scrollable)**
- A vertical list of large, thumb-friendly block cards.
- **Interaction:** Tapping a block triggers a `layoutId` animation where the block visually "flies" from the list into the HUD slot.

**3. "The Big Red Button"**
- A floating Action Button (FAB) at the bottom right: "COMPILE & RUN".
- On success: The entire screen dims, and Sprout-E's Glass Terminal slides up with the result.

---

## 2. Physics & "Juice" Questions

### Q1: "Snap-to-Grid" vs. "Free-Form Magnetic"
- **Option A: Hard Grid.** Blocks snap to strict 40px grid lines. (Best for precision/engineering feel).
- **Option B: Magnetic Free-Form.** Blocks float freely but "suck" into slots when within 50px. (Best for "Game" feel).
*Recommendation: Option B for beginners to reduce friction.*

### Q2: Career Badge Integration
- Should the "Career Badge" (e.g., "Junior Data Detective") be a **passive achievement** (unlocks silently) or an **intrusive celebration** (full-screen overlay)?
- *Proposal:* Intrusive Celebration. Since this is gamified, users crave the dopamine hit of a "Level Up" screen.

## 3. Framer Motion "Snap-and-Glow" Code Snippet
(Proposed for Step 2)

```tsx
<motion.div
  layoutId={block.id}
  drag
  dragConstraints={constraintsRef}
  dragElastic={0.2}
  whileDrag={{ scale: 1.1, zIndex: 50, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}
  onDragEnd={handleSnap}
  className="glass-block"
>
  {/* Inner Glow connects to Career Path color */}
  <div className="absolute inset-0 bg-blue-500/20 opacity-0 hover:opacity-100 transition-opacity" />
</motion.div>
```