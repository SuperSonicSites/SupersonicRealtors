# Client Portal CAD (V1)

Date: 2026-02-02
Scope: Client portal only (login, onboarding, listings, new order)
Goal: CAD-precise documentation for implementation.

---

## 0. Principles (KISS + UX)
- Magic-link auth only.
- Onboarding should be sleek, typeform-style, minimal friction.
- Order submission form is simple, KISS, but must follow UX practices.
- Client download is enabled only when status = `completed`.

---

## 1. Auth + Routing
(Refer to `UI UX Spec.md` for exact component sizing, spacing, and animation.)

### 1.1 Login
- Magic-link email login.
- On successful auth:
  - role = admin -> `/admin`
  - role = client -> `/dashboard`

### 1.2 First-Time Onboarding
- Required only on first login if profile is incomplete.
- Typeform-style multi-step wizard with progress indicator.
- Fields captured (client-editable):
  - `full_name`
  - `brokerage_name`
  - `reporting_contact`
  - `reporting_email`
  - `brokerage_logo_path` (upload required)

---

## 2. Dashboard (Client)

### 2.1 Listings Grid
- Shows only listings belonging to the client.
- Status badges for each listing.
- Skeleton loading state required.

### 2.2 Listing Card
Minimum contents:
- Address
- Status badge
- Created date
- Button: "Download Report" only when status = `completed` and `report_pdf_path` exists.

---

## 3. New Order (Client)

### 3.1 Order Fields (Required unless noted)
- `address`
- `type_of_ad` (enum: `video` | `photos`)
- `listing_url` (Realtor.ca listing URL)
- `realtorca_report_stat_link`
- `budget`
- `target_cities`
- `description` (optional)
- `photo_source_link` (Dropbox/Google Drive)
- `special_notes` (optional)

### 3.2 Form UX
- Simple, KISS form for ad order submission.
- Clear validation errors inline.
- Success toast and redirect to dashboard.

---

## 4. Validation (Zod)

### 4.1 Client Order Schema
- Address min length
- Type of ad required
- Valid URLs for Realtor.ca link and report stat link
- Photo source link required
- Budget and target cities required

---

## 5. File Map (Client)

Required structure:
- `src/app/(dashboard)/dashboard/page.tsx`
- `src/app/(dashboard)/dashboard/new/page.tsx`
- `src/components/dashboard/listing-grid/*`
- `src/components/dashboard/order-form/*`
- `src/lib/actions.ts` (create listing)
- `src/lib/schemas.ts` or `src/lib/schemas/listing.ts`

---

## 6. Open Questions (if needed later)
- Should clients be allowed to edit existing listings?
- Should clients see `completed` listings in a separate archive view?

---

End of Client CAD spec.
