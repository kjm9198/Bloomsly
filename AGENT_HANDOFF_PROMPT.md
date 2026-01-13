# 🤖 AGENT HANDOFF: SPROUTLY (Session Transfer to GPT-4o)

## 📌 Project Context
**Project:** Sproutly (Gamified Learning Platform for Kids)
**Stack:** Next.js 14, Tailwind CSS, Framer Motion, Lucide React, Convex (Backend), Clerk (Auth).
**Current Date:** Jan 12, 2026.

## 🌟 The "Golden Standard" (Latest Achievement)
We have successfully defined the **Mission Architecture** using **Class 01: The Data Box** as the prototype. All future missions MUST follow this exact structure to ensure consistency.

### 1. The Architecture
*   **Component:** `src/components/missions/mastery/mission-mastery-view.tsx`
    *   This is the master container. It handles navigation between 3 stages: `Discovery` -> `Logic Lab` -> `Project`.
*   **Data Source:** `src/lib/mission-registry.ts`
    *   All text (English/Polish/Vietnamese) flows from here. 
    *   **Crucial Change:** We replaced generic "metaphors" with a structured **`lessonPlan`** object.

### 2. The Three Stages (Strict Format)

#### Phase 1: Discovery (The Lesson)
*   **UI:** A 3-Tab Interface (`LessonContent` component).
*   **Tabs:**
    1.  **Concept:** The "What" (e.g., Variable is a Box).
    2.  **Rules:** The "How" (e.g., `name = value`).
    3.  **Guide:** The "Task" (Preview of the detailed game mechanic).
*   **UX:** The "I'm Ready" button is locked until all 3 tabs are visited.

#### Phase 2: Logic Lab (The Mechanic)
*   **UI:** Drag-and-Drop vacuum tube interface.
*   **Logic:** Users drag "Data Fuel" (Values) into "Memory Slots" (Variables).
*   **Validation:** Clicking "Execute" runs a mock compiler check.
    *   *Error Handling:* Returns specific errors (e.g., "Type Error: Expected String, got Number").

#### Phase 3: Project (The Output)
*   **UI:** A terminal simulation that prints the result of the logic and "saves" it to the user's profile.

## 🚀 Immediate Next Steps (Task List for GPT-4o)

Your goal is to implement **Class 02: The Math Engine (Basic Operators)** using the pattern established in Class 01.

### Task 1: Update Mission Registry (`src/lib/mission-registry.ts`)
You need to write the content for `py-01-02` (Math Operators).
*   **ID:** `py-01-02`
*   **Lesson Plan:**
    *   *Concept:* Computers are super-fast calculators.
    *   *Rules:* Operations `+`, `-`, `*`, `/`. Emphasize that `*` is multiplication (not `x`) and `/` is division.
    *   *Guide:* "Fuel Calculation".
*   **Logic Lab:**
    *   *Challenge:* "Calculate Fuel for Launch".
    *   *Items:* `10` (Fuel), `5` (Distance), `*` (Operator).
    *   *Slots:* `fuel_tank`, `operator`, `distance`.
    *   *Validation:* Ensure the user puts a number in `fuel`, `*` in operator, and number in `distance`.

### Task 2: Verify `MissionMasteryView` Scalability
*   Ensure the `LessonContent` component works generically for any data passed from the registry (it should, but verify).
*   Ensure the `LogicLabStage` can handle the new "Operator" type if you introduce it (currently it handles Strings/Integers).

## ⚠️ Coding Guidelines (Strict)
1.  **Zero-Scroll Policy:** The app uses `flex-1 overflow-hidden` layouts. Never add global scrollbars to the window. Scroll within containers only.
2.  **Glassmorphism:** Use `bg-slate-900/50 backdrop-blur-md border-white/5` for panels.
3.  **Type Safety:** No `any`. Define interfaces for new Registry content if needed.
4.  **No "Under Construction":** If a mission exists in the UI, it must load real data.

## 📂 Key Files
*   `src/components/missions/mastery/mission-mastery-view.tsx` (The Engine)
*   `src/lib/mission-registry.ts` (The Content / Database)
*   `src/data/friendly-missions.ts` (The Map Coordinates / Visual Nodes)

## 💬 Handoff Note
"The foundation is solid. The validation logic in the Logic Lab is now permissive (allows dragging anything anywhere) but strict on execution (throws errors). This provides the best learning feedback loop. Keep this pattern."
