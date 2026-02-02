# Admin Back-Office CAD (V1)

Date: 2026-02-02
Scope: Admin back-office only (Kanban, listing editor, report generation, client profile edits)
Goal: CAD-precise documentation so implementation can proceed without assumptions.

---

## 0. Non-Goals (KISS)
These are intentionally excluded from V1:
- Short.io link creation and tracking
- Realtor.ca stat link ingestion (no API automation; screenshots are still required)
- Meta Ad preview uploads (not required)
- CRM IDs, Zoho automations, custom logs
- Ad Creative library/lookup system
- Audit history of status changes

---

## 1. Auth + Routing

### 1.1 Shared Magic Link Login
- All users authenticate via the same login page.
- On successful auth, routing is role-based:
  - role = admin -> redirect to `/admin`
  - role = client -> redirect to `/dashboard`

### 1.2 Admin Route Protection
- `/admin` must be protected in middleware.
- If a user is not authenticated, redirect to `/login`.
- If authenticated but role != admin, redirect to `/dashboard`.

Implementation note:
- Use Supabase auth helpers in `middleware.ts`.
- RLS still protects data, but UI should not show admin surface to clients.

---

## 2. Data Model (Admin-Used Fields Only)

### 2.1 profiles
Required for Admin editing:
- `id`
- `email`
- `role`
- `full_name`
- `brokerage_name`
- `brokerage_logo_path` (required on onboarding)

### 2.2 listings
Admin surfaces these fields:
- `id`
- `user_id`
- `address`
- `type_of_ad`
- `listing_url`
- `realtorca_report_stat_link`
- `mls_number`
- `destination_url`
- `shortio_link`
- `shortio_link_id`
- `report_due_date`
- `budget`
- `target_cities`
- `description`
- `photo_source_link` (Dropbox/Google Drive link provided by client)
- `photo_paths` (array of storage paths)
- `report_realtorca_7days_path` (screenshot)
- `report_realtorca_30days_path` (screenshot)
- `report_realtorca_90days_path` (screenshot)
- `report_shortio_screenshot_path` (screenshot)
- `report_facebook_graph_path` (screenshot)
- `report_facebook_previews_path` (screenshot)
- `status`
- `report_pdf_path`
- `stat_impressions`
- `stat_clicks`
- `stat_spend`
- `stat_ctr`

Note: `photo_source_link` is required for admin workflow and must be added to the schema (name is `photo_source_link`).

---

## 3. Storage Rules (Supabase)

### 3.1 Bucket
- Bucket: `listing-assets`
- Public access for downloads (PDFs)
- Authenticated users can upload (admin-only UI; enforced by role middleware)

### 3.2 Photo Storage Path Convention
- Use: `listing-assets/listings/{listingId}/{uuid}.{ext}`
- All admin-uploaded images for a listing are stored under this listing folder.
- `photo_paths` is an array of these relative paths.

### 3.3 Report Screenshot Path Convention
- Use: `listing-assets/reports/{listingId}/assets/{uuid}.{ext}`
- Store all report screenshots here

### 3.4 Report PDF Path
- Use: `listing-assets/reports/{listingId}.pdf`
- Save this path to `listings.report_pdf_path`.

### 3.5 Image Constraints
- Max size: 2 MB per image upload
- Enforce on client-side before upload

---

## 4. Admin Back-Office UI (Pages + Components)
(Refer to `UI UX Spec.md` for exact component sizing, spacing, and animation.)

### 4.1 `/admin` Kanban

**Columns (status enum order):**
1. `new_request`
2. `processing`
3. `live`
4. `report_ready`
5. `completed`

**Behavior:**
- Use TanStack Query v6 to fetch listings.
- Drag & drop with `@hello-pangea/dnd`.
- Optimistic update on drag end:
  1. Update local UI state immediately.
  2. Call server action `updateListingStatus(id, newStatus)`.
  3. On error, rollback and show toast error.
  4. On success, show toast success.

**Motion:**
- While dragging, cards get `shadow-xl` and slight rotation.

**Card Content (minimum):**
- Address
- Status badge
- Created date
- Click to open editor sheet

### 4.2 Admin Listing Editor (Sheet)
A slide-over sheet opened from a card. Sections:

**A. Listing Context (read-only):**
- Address
- Budget
- Target Cities
- Description
- Special Notes
- Listing URL
- Type of Ad
- Realtor.ca Report Stat Link
- MLS Number
- Destination URL
- Short.io Link
- LinkID
- Report Due Date
- Photo Source Link (Dropbox/Google Drive)\r
- Photo Source Link (Dropbox/Google Drive)

**B. Photo Manager + Report Assets (admin uploads):**
- Upload grid mirrors UI blueprint: 1 hero slot, 6 supporting slots, report asset grid
- Required for report: minimum 1 hero + 6 supporting images
- `photo_paths[0]` is the hero image; `photo_paths[1..6]` are supporting images
- Required report screenshots: Realtor.ca 7 days, 30 days, 90 days
- Required report screenshots: Short.io (single screenshot)
- Required report screenshots: Facebook performance graph (1 image)
- Required report screenshots: Facebook preview list (1 image)
- Admin uploads images (max 2 MB each)
- Admin uses client-provided Dropbox/Google Drive link as source; client does not upload directly
- Admin must upload required report screenshots (Realtor.ca + Short.io)\r
- Admin uses client-provided Dropbox/Google Drive link as source; client does not upload directly
- Display current images with ability to replace/remove
- Save changes to `photo_paths`

**C. Report Metrics (manual):**
- `stat_impressions`
- `stat_clicks`
- `stat_spend`
- `stat_ctr` (manual only)

**E. Status Control:**
- Admin can set any of the 5 statuses

**F. Report Generation:**
- Button: "Generate Report"
- Disabled until all required fields/assets are present (see Section 4.2)
- Calls server action `generateReport(listingId)`
- Does NOT auto-change status
- On success, toast success

### 4.3 Admin Client Profile Editor
- Admin can edit `profiles` for cleanup and logo changes
- Fields editable:
  - `full_name`
  - `brokerage_name`
  - `brokerage_logo_path` (image upload)
  - `reporting_contact`
  - `reporting_email`
- `email` (immutable; login cannot be changed)
- Accessed from admin UI (link in sidebar or from listing card)

---

## 5. Server Actions (Admin)

### 5.1 `updateListingStatus(id, status)`
- Validates with Zod enum
- Updates `listings.status`
- Returns updated row

### 5.2 `updateListingDetails(input)`
- Updates listing fields from the editor:
    - `stat_impressions`
  - `stat_clicks`
  - `stat_spend`
  - `stat_ctr`
  - `photo_paths`
  - `status`

### 5.3 `generateReport(listingId)`
- Fetch listing + profile (for logo)
- Render PDF with `@react-pdf/renderer`
- Cover image uses first item in `photo_paths`
- Upload to `listing-assets/reports/{listingId}.pdf`
- Update `report_pdf_path`
- Does not change `status`

### 5.4 `updateProfile(input)`
- Update profile fields, including brokerage logo path

---

## 6. Validation (Zod)

### 6.1 Admin Listing Update Schema
- `id`: uuid
- `status`: listing_status enum (optional)
- `type_of_ad`: enum (`video` | `photos`)
- `listing_url`: url (optional)
- `realtorca_report_stat_link`: url (optional)
- `mls_number`: string (optional)
- `destination_url`: url (optional)
- `shortio_link`: url (optional)
- `shortio_link_id`: string (optional)
- `report_due_date`: date (admin-only)
- `budget`: string
- `target_cities`: string
- `description`: string (optional)
- `special_notes`: string (optional)
- `photo_source_link`: url
- `photo_paths`: array of strings
- `report_realtorca_7days_path`: string
- `report_realtorca_30days_path`: string
- `report_realtorca_90days_path`: string
- `report_shortio_screenshot_path`: string
- `report_facebook_graph_path`: string
- `report_facebook_previews_path`: string
- `stat_impressions`: nonnegative int
- `stat_clicks`: nonnegative int
- `stat_spend`: nonnegative number
- `stat_ctr`: nonnegative number

### 6.2 Profile Update Schema
- `id`: uuid
- `full_name`: optional
- `brokerage_name`: optional
- `brokerage_logo_path`: string (required when setting)
- `email`: optional

---

## 7. Data Fetching (Admin)

### 7.1 Kanban Query
- Query key: `['listings','admin']`
- Fetch all listings, ordered by `created_at desc`

### 7.2 Listing Detail Query
- Fetch by id
- Include `profiles` join to fetch brokerage logo for report generation

### 7.3 Profile List/Detail
- Provide admin view of profiles (simple list)

---

## 8. File Map (Admin)

Required structure (from docs):
- `src/app/(dashboard)/admin/page.tsx`
- `src/components/admin/kanban/*`
- `src/components/admin/editor-sheet/*`
- `src/components/admin/profile-editor/*`
- `src/lib/actions.ts` (admin actions)
- `src/lib/data.ts` (admin queries)
- `src/lib/schemas.ts` or `src/lib/schemas/listing.ts`

---

## 9. UX Requirements
- No blank screens: skeleton loading state on `/admin`.
- Toasts via `sonner`:
  - Success on status update and report generation
  - Error on failure and rollback

---

## 10. Open Questions (if needed later)
- Should photo upload include drag-and-drop or file picker only?
- Confirm exact required report assets list (if any additions beyond Realtor.ca + Short.io screenshots)\r

---

End of CAD spec.

