# Supersonic Realtor — Project Management

_Last updated: 2026-02-02 11:42 AM EST_

## 0) Purpose
A single source of truth for project status. Every task below must be explicitly marked when completed. Keep this file updated after each work session.

---

## 1) Project Summary
**Product:** Supersonic Realtor (Custom V1)
**Goal:** Branded portal for realtors to request ads + receive downloadable PDF reports.
**Stack:** Next.js 16.1.6 (App Router), React 19.2, Tailwind v4, Supabase, Zod, TanStack Query, @react-pdf/renderer.
**Design:** “Supersonic” blue (#1d508e), clean, high-contrast, CAD-precise.

---

## 2) Decisions Locked In
- **Storage:** Supabase Storage bucket: `supersonicrealtors`.
- **Admin Bootstrap:** `dev@supersonicsites.com` auto-promoted on first login.
- **Reports:** Admin clicks Generate → PDF stored → Download button appears; “Send” later (email provider deferred).
- **CTR:** Manual input; no auto-calc.
- **Budget/Targeting:** Free text.
- **Wizard Steps:** 3-step flow (Address → Photos → Targeting/Budget).
- **Onboarding:** SaaS-style onboarding capturing name, brokerage, logo, avatar.

---

## 3) Current Codebase Snapshot (as of now)
**Exists:**
- Basic Next.js app scaffold with routes:
  - `/login`, `/auth/callback`
  - `/dashboard` + `/dashboard/new`
  - `/admin`
- Basic layout shell for dashboard.
- Server actions for onboarding, create listing, update listing/status, set admin role.
- Zod schemas (listing create/update + profile onboarding).
- Supabase client setup (server/browser/service).
- Supabase schema SQL + listing status constants.

**Missing/Not wired:**
- Auth flow wiring (magic link + callback handling + middleware).
- Onboarding flow + storage uploads.
- Listing create form wired to server actions + validation + uploads.
- Listing list UI for client dashboard (from DB).
- Admin kanban board (data + drag/drop + optimistic updates).
- PDF generator + report storage + download button.
- Docs-as-code readmes + JSDoc coverage.

---

## 4) Master Task List (Exhaustive)
> Mark items [x] when completed. Keep “In Progress” at top of each section.

### 4.1 Foundations & Tooling
- [ ] **(IN PROGRESS)** Confirm project directory is the active workspace and clean.
- [ ] Add root README with project overview + setup steps.
- [ ] Add repo-level CONTRIBUTING.md or notes for docs-as-code.
- [ ] Add workspace-wide lint/format policy (if needed).

### 4.2 Supabase Setup
- [ ] Run `schema.sql` in Supabase SQL editor.
- [ ] Create storage bucket `supersonicrealtors` (public read + authenticated upload).
- [ ] Add storage policies for photos + PDFs.
- [ ] Generate `database.types.ts` from Supabase.
- [ ] Create `src/lib/database.md` documenting tables + RLS.

### 4.3 Auth & Middleware
- [x] Implement Supabase SSR auth helpers + middleware.
- [x] Wire magic link login form to Supabase auth.
- [x] Implement `/auth/callback` session completion.
- [x] Add protected routing for dashboard/admin.
- [x] Bootstrap admin role on first login (env whitelist).

### 4.4 Onboarding Flow (SaaS-style)
- [x] Onboarding page + flow (route: /onboarding).
- [x] Fields: name, brokerage name, logo upload.
- [x] Upload logo to Supabase Storage.
- [x] Save profile using `saveOnboarding` action.
- [ ] Optional avatar capture (not in DB schema) — pending decision.
- [ ] Gating/redirect into onboarding for first-time users — pending.

### 4.5 Client Dashboard
- [ ] Fetch listings (per-user) via server data fetcher.
- [ ] Listing grid UI + empty state.
- [ ] Status badges.
- [ ] Download button for report when `report_ready`.
- [ ] Loading skeletons.

### 4.6 New Request Wizard
- [ ] Multi-step wizard UI (Address → Photos → Targeting/Budget).
- [ ] Inputs per spec (address, budget, location targeting, ad type, listing URL, report URL, comments).
- [ ] Photo upload flow (Supabase Storage) + path array.
- [ ] `useActionState` with `createListing` action.
- [ ] Success toast via Sonner.

### 4.7 Admin Kanban + Workstation
- [ ] Kanban board with status columns.
- [ ] Drag/drop with optimistic updates.
- [ ] Editor sheet for stats + preview URL.
- [ ] Generate report button.
- [ ] Status update + toast feedback.

### 4.8 PDF Engine
- [ ] Add @react-pdf/renderer dependency.
- [ ] Create PDF template (branding, cover image, stats grid).
- [ ] Server action generateReport(listingId).
- [ ] Upload PDF to storage + update listing.

### 4.9 UI/UX QA
- [ ] Desktop + mobile snapshot review.
- [ ] Punch list with severity + fixes.
- [ ] Apply fixes + verify.

### 4.10 Docs-as-Code
- [ ] README in `/components`, `/lib`, `/app/(dashboard)`.
- [ ] JSDoc on exported functions/components.
- [ ] Update `PROJECT_MANAGEMENT.md` after each milestone.

---

## 5) Open Questions / TBD
- Email provider for “Send Report” action (Resend/Postmark/SendGrid) — deferred.
- Storage policy SQL specifics — to finalize.

---

## 6) Completed Tasks
- [x] Initial Next.js scaffold exists.
- [x] Base routes created (login, auth callback, dashboard, admin).
- [x] Supabase client setup (server/browser/service).
- [x] Zod schemas + server actions created.
- [x] Schema SQL present in repo.
- [x] Listing status constants defined.

---

## 7) Change Log
- 2026-02-02: Created project management file; captured current scope and task list.
- 2026-02-02: Wired auth flow (magic link, callback, middleware), admin bootstrap, and protected routing.
- 2026-02-02: Added onboarding page with Supabase logo upload + profile save.
