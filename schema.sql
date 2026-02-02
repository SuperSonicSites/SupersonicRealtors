-- Supersonic Realtor Database Schema
-- Target: Supabase (PostgreSQL 16)
-- Author: Supersonic Architect

-- 1. CLEANUP (For fresh installs)
DROP TRIGGER IF EXISTS update_listings_timestamp ON listings;
DROP FUNCTION IF EXISTS update_updated_at();
DROP TABLE IF EXISTS listings;
DROP TABLE IF EXISTS profiles;
DROP TYPE IF EXISTS listing_status;

-- 2. ENUMS & EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE TYPE listing_status AS ENUM ('new_request', 'processing', 'live', 'report_ready', 'completed');

-- 3. PROFILES (Extends Supabase Auth)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT CHECK (role IN ('client', 'admin')) DEFAULT 'client',
  full_name TEXT,
  brokerage_name TEXT,
  brokerage_logo_path TEXT, -- Path in 'supersonicrealtors' bucket
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. LISTINGS (Core Entity)
CREATE TABLE public.listings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) NOT NULL,

  -- Client Inputs
  address TEXT NOT NULL,
  listing_url TEXT,     -- Realtor.ca listing link (required by form)
  budget TEXT,          -- Text field to allow "$50 (Starter)" formats
  target_cities TEXT,   -- Simple text string or CSV
  ad_type TEXT,         -- 'photo' | 'video'
  realtor_report_url TEXT, -- Realtor.ca report link
  description TEXT,     -- Comments / extra info
  photo_paths TEXT[],   -- Array of paths in 'supersonicrealtors' bucket

  -- Workflow
  status listing_status DEFAULT 'new_request',

  -- Admin Manual Outputs
  fb_ad_preview_url TEXT,
  report_pdf_path TEXT, -- Path to the final generated PDF

  -- Reporting Metrics (Manual Entry)
  stat_impressions INTEGER DEFAULT 0,
  stat_clicks INTEGER DEFAULT 0,
  stat_spend DECIMAL(10,2) DEFAULT 0.00,
  stat_ctr DECIMAL(5,2) DEFAULT 0.00,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. AUTOMATION
-- Auto-update timestamps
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

-- 6. ROW LEVEL SECURITY (RLS)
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

-- 7. STORAGE BUCKET CONFIGURATION (Execute in Supabase Storage UI)
-- Bucket Name: 'supersonicrealtors'
-- Policy: Public Read (Enabled)
-- Policy: Authenticated Upload (Enabled)
