# Module 3 (Loops) & Boss Mission Proposal

## 1. Visualizing the "Loop" Block (The C-Shape)
To explain "Nesting" to a beginner without using the word "Scope", we will use the **"Container Metaphor"**.

**The Visual (C-Shape):**
Instead of a single line block, a Loop Block is a **Wrapper**.
```
┌──────────────────────────────┐
│ 🔄 REPEAT MACHINE (5 Times)  │ <--- Header
│ ┌──────────────────────────┐ │
│ │  [ DROP BLOCKS HERE ]    │ │ <--- Nested Drop Zone (Child Slot)
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

**Technical Implementation:**
- **Recursive Rendering:** The `BlockRunner` component will be updated to render blocks recursively. If a block has `hasChildren: true`, it renders a sub-`Droppable` area.
- **Auto-Expansion:** The C-Shape grows vertically using `layout` props in Framer Motion as blocks are added inside.
- **Sparkle Effect:** As requested, when a block matches the nesting level, the border pulses Gold (`#EAB308`).

## 2. Boss Mission: "The Security Scanner" (Module 1 Capstone)
**Concept:**
The user must combine **Variables**, **Math**, and **Basic Logic** to build a door lock.

**Task:**
1. Create variable `PassCode` = 1234
2. Create variable `Input` = 1224
3. Calculate `Difference` = `PassCode` - `Input`
4. If `Difference` == 0, Open Door.

**JSON Payload (Draft):**
```json
{
  "id": "py-boss-01",
  "title": "The Security Gate",
  "category": "boss",
  "isBoss": true,
  "requirements": ["py-01", "py-02"],
  "blocks": [
    { "type": "variable", "label": "PassCode" },
    { "type": "variable", "label": "Input" },
    { "type": "math", "label": "-" },
    { "type": "logic", "label": "==" }
  ]
}
```

## 3. Engineer's Question
**Q: Should we add a 'Boss Mission' at the end of each Module?**

**A: YES.**
*Reasoning:* "Deep Space" requires milestones.
- **Psychology:** Users need a "Exam" that feels like a game to consolidate memory.
- **Reward:** Boss Missions drop "Rare" career items (e.g., "Golden Python Key") which are displayed on the user's profile.
- **Pacing:** It prevents the "Tutorial Hell" feeling by forcing synthesis of knowledge.
