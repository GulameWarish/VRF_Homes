-- Run this SQL in your Supabase SQL Editor to create the enquiries table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id BIGSERIAL PRIMARY KEY,
  reference_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  city TEXT,
  pincode TEXT,
  segment TEXT,
  property_type TEXT,
  preferred_brand TEXT,
  service_required TEXT,
  project_size TEXT,
  message TEXT,
  lead_source TEXT DEFAULT 'Website',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Grant INSERT permission to anon role (required by Supabase PostgREST)
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE public.enquiries TO anon;
GRANT USAGE, SELECT ON SEQUENCE public.enquiries_id_seq TO anon;

-- Allow public website visitors to insert new leads (read/update/delete remain private)
DROP POLICY IF EXISTS "Allow public lead inserts" ON public.enquiries;
CREATE POLICY "Allow public lead inserts"
ON public.enquiries
FOR INSERT
TO anon
WITH CHECK (true);
