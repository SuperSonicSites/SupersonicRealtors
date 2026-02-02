# Production Docs (Authoritative)

Date: 2026-02-02
Purpose: Single source of truth for building Supersonic Realtor (Custom V1)

---

## 1. Core Specs
- `Schema.md` ? database schema and storage conventions
- `Admin Backoffice CAD.md` ? admin workflow, kanban, report assets, server actions
- `Client Portal CAD.md` ? client workflow, onboarding, order submission
- `UI UX Spec.md` ? visual system, component blueprints, motion

---

## 2. Build Order (Recommended)
1. Schema + Supabase setup
2. Auth + middleware routing
3. Admin kanban + editor
4. Report asset uploads + PDF generation
5. Client onboarding + dashboard + order form
6. QA checklist and polish

---

## 3. Single Source of Truth
Only edit files in this folder. Legacy docs in `.docs/` root are archival.
