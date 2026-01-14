# MASTER DEVELOPMENT ROADMAP: SPROUTLY

## Phase 1: The Architecture & Core Engine (The Skeleton)
Before we write any lessons, we need the "Console" that runs them.

*   [ ] **Game Context Provider:** A global state manager (React Context) that tracks:
    *   Robot Position (x, y)
    *   Grid State (Walls, Items, Goals)
    *   Inventory (Variables the user creates)
*   [ ] **The "Block" Component:** A reusable drag-and-drop block (e.g., Move, If, Loop) that snaps together.
*   [ ] **The "Compiler" Service:** A function that translates those visual blocks into actual Python code strings to display in the terminal.

## Phase 2: The Content (Sectors A-F)
We will build these as data objects to feed into the Engine (JSON based).

### Sector A: Neural Awakening (Free)
*Focus: Variables & Basic Movement*
*   **Level 01:** "Hello World" – Moving 1 step.
*   **Level 02:** "Memory Cells" – Creating a variable x = 3.
*   **Level 03:** "The Calculator" – x + y movement.
*   **Level 04:** "String Theory" – Text data.
*   **Level 05 (Project):** The Personal Assistant (Input/Output logic).

### Sector B: The Decision Core (Free)
*Focus: Booleans & Conditionals*
*   **Level 06:** "True or False" – Boolean logic.
*   **Level 07:** "The Gate" – Simple if statement.
*   **Level 08:** "The Fork" – if / else paths.
*   **Level 09:** "The Scanner" – Comparison operators (>, <).
*   **Level 10 (Project):** The Security Gate (Password logic).

### Sector C: The Infinite Loop (Freemium Starts)
*Focus: Loops & Iteration*
*   **Level 11 (Free):** "The Repeater" – Intro to while.
*   **Level 12 (Paid):** "The Treadmill" – for loops.
*   **Level 13 (Paid):** "Range Rover" – range() function.
*   **Level 14 (Paid):** "Nested Thoughts" – Loop inside a loop.
*   **Level 15 (Project):** The Scavenger Hunt (Grid traversal).

### Sector D: The Architect’s Toolbox (Paid)
*Focus: Lists & Functions*
*   **Level 16 (Free):** "The Backpack" – Lists [].
*   **Level 17 (Paid):** "Sorting Hat" – List methods (.append, .sort).
*   **Level 18 (Paid):** "Custom Cmds" – Defining Functions def.
*   **Level 19 (Paid):** "Arguments" – Passing parameters.
*   **Level 20 (Project):** The Supply Chain (Inventory management).

### Sector E: Structural Integrity (Paid)
*Focus: Dictionaries & Sets*
*   **Level 21 (Free):** "The Database" – Key/Value pairs {}.
*   **Level 22 (Paid):** "Unique IDs" – Sets ().
*   **Level 23 (Paid):** "Text Cleaner" – String manipulation.
*   **Level 24 (Paid):** "The Input" – input() interactions.
*   **Level 25 (Project):** The City Directory (Searchable database).

### Sector F: System Protocol (Paid)
*Focus: Safety & Modules*
*   **Level 26 (Free):** "The Shield" – try / except.
*   **Level 27 (Paid):** "Import Power" – Modules (random, math).
*   **Level 28 (Paid):** "Documentation" – Comments & Clean Code.
*   **Level 29 (Paid):** "System Audit" – Review/Optimization.
*   **Level 30 (Project):** The Automated Courier (Capstone).

## Phase 3: The Infrastructure (The Business)
*   [ ] **Supabase/Convex Setup:** Users table, Progress tracking, "Pro" status flag.
*   [ ] **Auth System:** Google Login + Email/Password (and the "Parental Email" trigger).
*   [ ] **Payment Gateway:** Stripe Checkout integration (Card + BLIK).
*   [ ] **The "Paywall" Component:** The UI that locks levels 12-30.
