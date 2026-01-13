# 📘 Sproutly UI/UX Design Standards & Documentation

> **Strict Protocol:** All developers and agents must adhere to these rules when creating new levels or modifying the Hubs.

## 1. Visual Architecture (The "Data Box" Standard)
For all Learning Levels (Missions/Games):

*   **Layout Structure:** Must use the "3-Column Split-View":
    1.  **Left (25%):** Briefing / Theory / Context.
    2.  **Center (50%):** Interactive Logic Lab (Drag-and-Drop / Coding).
    3.  **Right (25%):** System Status / ID Card / Debug Output.
*   **Navigation:**
    *   Fixed top bar containing `BRIEFING` | `LOGIC LAB` | `DEPLOY` tabs.
    *   **Briefing Control:** Must include internal `Previous` and `Next` buttons to paginate through theory.
*   **The "Reveal" Rule:**
    *   ❌ Never use "Under Maintenance" screens or block access.
    *   ✅ Always render the UI. If content is missing, display a "System Initializing..." placeholder inside the Briefing text area.

## 2. SproutBot Global Behavior
The Robot Companion (`<SproutBot />`):

*   **Global Presence:** Must be implemented in `AppShell` or a global layout wrapper.
*   **Mobility:** Must be **draggable** (`drag` prop via Framer Motion) with `dragConstraints` set to the window.
*   **The "Clear View" Rule:**
    *   The "AI Hint/Sparkle" icon must be an **absolute-positioned badge** at the top-right of the robot's head.
    *   `z-index: 1000`.
    *   **Crucial:** It must NEVER overlap the text inside the speech bubble.

## 3. Mission & Game Hub Layouts
The "Hub" pages (`/missions`, `/game-hub`):

*   **The "Saga Path":**
    *   Missions must be rendered as **Horizontal Nodes** (Dimensions: `144px x 176px`).
    *   Background: Dark Blueprint Grid (`opacity-5`, `z-0`).
*   **Centering Protocol:**
    *   Container must use `w-full flex items-center justify-center`.
    *   ❌ No "Fade Masks" or gradients on the far left/right that clip content.
*   **Unit Navigation:**
    *   Tabs (U1, U2, U3) must be horizontally aligned.
    *   **Placement:** Top-Right of the Header, immediate right of the "GAME HUB" / "MISSION HUB" title.

## 4. Animation Standards
Motion Physics (Framer Motion):

*   **Drag-and-Drop:**
    *   Use `layoutId` for shared element transitions where possible.
    *   **Spring Physics:** `type: "spring", stiffness: 300, damping: 30`.
*   **Prohibited Effects:**
    *   ❌ Delete all CSS `transform: scale()` or "tube stretch" animations.
    *   ✅ Use smooth travel paths for data packets.

## 5. Multi-Language Protocol
Every text element must support **English (en)**, **Vietnamese (vi)**, and **Polish (pl)**.

*   **Implementation:** Use the `TRANSLATIONS` constant.
*   **Required Keys:**
    *   `title`
    *   `briefing`
    *   `task_goal`
    *   `success_msg`
    *   `ai_hint`
