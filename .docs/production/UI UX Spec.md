# UI/UX Spec (North Star)

Date: 2026-02-02
Scope: App-wide UI/UX system for Admin + Client
North Stars:
- Admin: Linear.app (structure) + Trello (kanban pattern) but more premium
- Client: Airbnb Host Dashboard (visual listings)

---

## 1. Design Principles
- Visual-first: Realtors sell homes, so images and visual hierarchy win over dense text.
- Calm, premium, efficient: fewer steps, no clutter, subtle contrast.
- Mobile-first: everything must feel great on phone.
- Feedback clarity: every action yields a visible response within 150ms.

---

## 2. Global UI System

### 2.1 Color + Surface
- Primary: `#1d508e` (Supersonic Blue)
- Primary hover: `#1a477d`
- Background: `#f8fafc` (Slate 50)
- Surface: `#ffffff`
- Border: `#e2e8f0` (subtle gray)
- Border strong: `#cbd5e1`
- Muted text: `#64748b`
- Success: `#16a34a`
- Warning: `#f59e0b`
- Error: `#dc2626`

### 2.2 Typography
- Primary font: modern neutral sans-serif (match Linear/Airbnb feel).
- Title scale:
  - Page title: 24?28px, font-weight 600?700
  - Section title: 18?20px, font-weight 600
  - Body: 14?16px, font-weight 400?500
  - Caption: 12?13px, font-weight 400

### 2.3 Spacing Scale
- Use 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48
- Card padding: 16?20px
- Section gap: 24?32px

### 2.4 Radius + Shadows
- Radius: 10px (rounded-lg feel)
- Card shadow: `shadow-sm`
- Elevated hover: `shadow-md`
- Dragging: `shadow-xl`

### 2.5 Buttons
- Primary: solid blue, white text
- Secondary: white surface, gray border
- Destructive: red surface, white text
- Button height: 40?44px
- Touch targets >= 44px

### 2.6 Badges
- Status badge: pill, upper-title case
- Colors:
  - new_request: slate
  - processing: amber
  - live: green
  - report_ready: blue
  - completed: purple

---

## 3. Layout System

### 3.1 Desktop Layout
- Two-panel layout: left sidebar + content.
- Sidebar width: 240px.
- Content max width: 1200px.
- Content padding: 24px.

### 3.2 Mobile Layout
- Sidebar collapses into sheet menu.
- Content padding: 16px.
- Listing cards stack in single column.

---

## 4. Admin UX (Linear + Trello, premium)

### 4.1 Sidebar
- Dark background: `#0f172a` or `#111827`.
- Active item: blue highlight + subtle left bar.
- Icons: monochrome, 20px.

### 4.2 Kanban
- Column background: `#f1f5f9` (light slate) with `#e2e8f0` border.
- Column header: bold, uppercase small.
- Cards:
  - Height: auto, min 100px.
  - Shadow: `shadow-sm`.
  - On hover: lift with `shadow-md`.
- Drag state:
  - rotate 1?2deg
  - scale 1.02
  - shadow `shadow-xl`
  - snap instantly on drop (optimistic).

### 4.3 Admin Editor Sheet
- Right-side sheet, width 420?520px.
- Sections separated by subtle borders.
- Upload zones: dashed border + drag & drop support.

### 4.4 Toasts
- Placement: bottom-right.
- Stack with 8px gap.
- Auto-dismiss 4?6s.

---

## 5. Client UX (Airbnb Host Dashboard)

### 5.1 Listings Grid
- Grid: 1 column mobile, 2?3 columns desktop.
- Card image ratio: 4:3 or 16:9.
- Image fills top 60?70% of card.

### 5.2 Listing Card
- Top-left status badge overlay.
- Address below image.
- Action button aligned right.
- When `completed`, show "Download Report" button.

### 5.3 Onboarding Wizard
- Typeform-style: one question per screen.
- Progress indicator.
- Large inputs.

---

## 6. Motion + Feedback
- Page enter: fade + 4px rise.
- Card hover: subtle scale 1.01.
- Kanban drag: elastic transition.
- Toast: slide in from right, fade out.

---

## 7. Accessibility
- AA contrast.
- Keyboard focus rings for buttons/inputs.
- Drag alternative via dropdown for accessibility.

---

## 8. Component Blueprints (Detailed)

### 8.1 Admin Kanban Column
- Header row height: 36px
- Column padding: 12px
- Column min width: 280px
- Column gap: 16px between columns
- Empty state: dashed border box with "Drop here" text

### 8.2 Admin Kanban Card
- Card padding: 16px
- Image thumbnail: 3:2 ratio, 100% width
- Title/address: 2-line clamp
- Status badge: top-right, small pill
- Metadata row: created date (muted) + badge
- CTA: "Open" button (ghost)

### 8.3 Admin Listing Editor Sheet
- Width: 480px desktop, full width on mobile
- Section layout:
  - Section title 14px uppercase, muted
  - Section body card with 12px padding
- Upload grid:
  - Hero slot: 1 large tile (2x width)
  - Supporting slots: 6 small tiles
  - Report screenshots: grid 2 columns on desktop, 1 column on mobile
- Drag/drop zones:
  - 2px dashed border
  - Hover: border turns blue

### 8.4 Toasts
- Max width: 320px
- Animation: 200ms slide in, 150ms fade out
- Stack spacing: 8px

### 8.5 Client Listing Card (Airbnb-style)
- Card aspect: 4:3 image + 1/3 content
- Image:
  - rounded top corners
  - subtle overlay gradient for badge contrast
- Status badge:
  - top-left
  - small capsule, bold text
- Content row:
  - Address (bold)
  - Secondary line: budget + target cities
- Button row:
  - Right aligned
  - Show "Download Report" only if status = completed

### 8.6 Client Onboarding Step
- Centered container (max width 520px)
- Large prompt (22?24px)
- Single input per screen
- Primary button aligned right
- Progress: step dots or bar at top

### 8.7 Client Order Form
- Simple stacked form
- Section: "Ad Order" title
- Fields grouped (address + listing url, budget + targeting, type of ad)
- Photo source link field with helper text
- Special notes at the end
- Submit button pinned at bottom on mobile

---

End of UI/UX Spec.
