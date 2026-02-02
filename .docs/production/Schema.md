# Schema (Single Source of Truth)

Date: 2026-02-02
Target: Supabase (PostgreSQL 16)
Status: Authoritative schema for the project. All updates go here.

---

## 1. Extensions + Enums

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE listing_status AS ENUM (
  'new_request',
  'processing',
  'live',
  'report_ready',
  'completed'
);
```

---

## 2. Tables

### 2.1 `profiles`

```sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT CHECK (role IN ('client', 'admin')) DEFAULT 'client',
  full_name TEXT,
  brokerage_name TEXT,
  brokerage_logo_path TEXT,
  reporting_contact TEXT,
  reporting_email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.2 `listings`

```sql
CREATE TABLE public.listings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) NOT NULL,

  -- Client Inputs
  address TEXT NOT NULL,
  type_of_ad TEXT CHECK (type_of_ad IN ('video','photos')),
  listing_url TEXT,
  realtorca_report_stat_link TEXT,
  mls_number TEXT,
  destination_url TEXT,
  shortio_link TEXT,
  shortio_link_id TEXT,
  report_due_date DATE,
  budget TEXT,
  target_cities TEXT,
  description TEXT,
  special_notes TEXT,
  photo_source_link TEXT, -- Dropbox/Google Drive link provided by client

  -- Admin Uploads
  photo_paths TEXT[], -- listing-assets/listings/{listingId}/...

  -- Report Assets (screenshots)
  report_realtorca_7days_path TEXT,
  report_realtorca_30days_path TEXT,
  report_realtorca_90days_path TEXT,
  report_shortio_screenshot_path TEXT,
  report_facebook_graph_path TEXT,
  report_facebook_previews_path TEXT,

  -- Workflow
  status listing_status DEFAULT 'new_request',

  -- Reporting Metrics (Manual Entry)
  stat_impressions INTEGER DEFAULT 0,
  stat_clicks INTEGER DEFAULT 0,
  stat_spend DECIMAL(10,2) DEFAULT 0.00,
  stat_ctr DECIMAL(5,2) DEFAULT 0.00,

  -- Output
  report_pdf_path TEXT, -- listing-assets/reports/{listingId}.pdf

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 3. Automation

```sql
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_listings_timestamp
BEFORE UPDATE ON listings
FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
```

---

## 4. Row Level Security (RLS)

```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Profile Policies
CREATE POLICY "Users view own profile"
ON profiles FOR SELECT USING (auth.uid() = id);

-- Listing Policies (Client)
CREATE POLICY "Clients view own listings"
ON listings FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Clients create listings"
ON listings FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Listing Policies (Admin)
CREATE POLICY "Admins view all listings"
ON listings FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Admins update all listings"
ON listings FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
```

---

## 5. Storage Conventions

- Bucket: `listing-assets`
- Listing images: `listing-assets/listings/{listingId}/{uuid}.{ext}`
- Report screenshots: `listing-assets/reports/{listingId}/assets/{uuid}.{ext}`
- Final PDF: `listing-assets/reports/{listingId}.pdf`

---

## 6. Notes

- `report_due_date` is admin-only and should not be visible in the client UI.

- `photo_source_link` is required for the admin workflow.
- Client download is only enabled when status = `completed`.
- Report generation is blocked until required assets are present:
  - 1 hero + 6 supporting images (from `photo_paths`)
  - Realtor.ca screenshots (7, 30, 90 days)
  - Short.io screenshot (single image)
  - Facebook performance graph screenshot
  - Facebook preview list screenshot
