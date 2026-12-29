-- Nexzora Softwares Supabase Database Schema
-- Run this in Supabase Dashboard -> SQL Editor

-- 1. Client Inquiries / Leads (from /contact and /admin)
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  reference_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'In Review', 'Contacted', 'Converted')),
  source TEXT NOT NULL DEFAULT 'Contact Form',
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Projects Portfolio (/projects and /work)
CREATE TABLE IF NOT EXISTS public.projects (
  slug TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  tagline_en TEXT NOT NULL,
  tagline_it TEXT NOT NULL,
  sector TEXT NOT NULL CHECK (sector IN ('Residential', 'Commercial', 'Marine')),
  location TEXT NOT NULL,
  year TEXT NOT NULL,
  image TEXT NOT NULL,
  project_url TEXT DEFAULT '',
  featured_home BOOLEAN DEFAULT FALSE,
  summary_en TEXT NOT NULL,
  summary_it TEXT NOT NULL,
  scope_en TEXT NOT NULL,
  scope_it TEXT NOT NULL,
  materials JSONB NOT NULL DEFAULT '[]'::jsonb,
  artisan_regions JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS project_url TEXT DEFAULT '';

-- 3. Blogs & Engineering Journal (/blogs and /blogs/[slug])
CREATE TABLE IF NOT EXISTS public.blogs (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  category_it TEXT NOT NULL,
  date_en TEXT NOT NULL,
  date_it TEXT NOT NULL,
  read_time TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT NOT NULL,
  image TEXT NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  title_en TEXT NOT NULL,
  title_it TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  excerpt_it TEXT NOT NULL,
  body_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  body_it JSONB NOT NULL DEFAULT '[]'::jsonb,
  points_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  points_it JSONB NOT NULL DEFAULT '[]'::jsonb,
  lists_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  lists_it JSONB NOT NULL DEFAULT '[]'::jsonb,
  conclusion_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  conclusion_it JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Services Catalog (/services and /services/[slug])
CREATE TABLE IF NOT EXISTS public.services (
  slug TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  eyebrow_en TEXT NOT NULL,
  eyebrow_it TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_it TEXT NOT NULL,
  tagline_en TEXT NOT NULL,
  tagline_it TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_it TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  hero_full_bleed BOOLEAN DEFAULT TRUE,
  stats JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  workflow JSONB NOT NULL DEFAULT '[]'::jsonb,
  showcase_images JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Co-Founders & Engineering Team (/about)
CREATE TABLE IF NOT EXISTS public.team_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role_en TEXT NOT NULL,
  role_it TEXT NOT NULL,
  group_name TEXT NOT NULL CHECK (group_name IN ('Co-Founder', 'Team')),
  image TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Site Settings (Admin-controlled UI visibility & configuration)
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Grant table privileges to Supabase API roles (RLS policies below still apply)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.leads,
  public.projects,
  public.blogs,
  public.services,
  public.team_members,
  public.site_settings
TO anon, authenticated;

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies for Website Catalog Tables
DROP POLICY IF EXISTS "Public read projects" ON public.projects;
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);

DROP POLICY IF EXISTS "Insert projects" ON public.projects;
CREATE POLICY "Insert projects" ON public.projects FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Update projects" ON public.projects;
CREATE POLICY "Update projects" ON public.projects FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete projects" ON public.projects;
CREATE POLICY "Delete projects" ON public.projects FOR DELETE USING (true);

DROP POLICY IF EXISTS "Public read blogs" ON public.blogs;
CREATE POLICY "Public read blogs" ON public.blogs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Insert blogs" ON public.blogs;
CREATE POLICY "Insert blogs" ON public.blogs FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Update blogs" ON public.blogs;
CREATE POLICY "Update blogs" ON public.blogs FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete blogs" ON public.blogs;
CREATE POLICY "Delete blogs" ON public.blogs FOR DELETE USING (true);

DROP POLICY IF EXISTS "Public read services" ON public.services;
CREATE POLICY "Public read services" ON public.services FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read team_members" ON public.team_members;
CREATE POLICY "Public read team_members" ON public.team_members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Insert team_members" ON public.team_members;
CREATE POLICY "Insert team_members" ON public.team_members FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Update team_members" ON public.team_members;
CREATE POLICY "Update team_members" ON public.team_members FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete team_members" ON public.team_members;
CREATE POLICY "Delete team_members" ON public.team_members FOR DELETE USING (true);

-- Policies for Client Inquiries (Contact Form & Admin Dashboard)
DROP POLICY IF EXISTS "Public insert leads" ON public.leads;
CREATE POLICY "Public insert leads" ON public.leads FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Read leads" ON public.leads;
CREATE POLICY "Read leads" ON public.leads FOR SELECT USING (true);

DROP POLICY IF EXISTS "Update leads" ON public.leads;
CREATE POLICY "Update leads" ON public.leads FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete leads" ON public.leads;
CREATE POLICY "Delete leads" ON public.leads FOR DELETE USING (true);

DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Insert site_settings" ON public.site_settings;
CREATE POLICY "Insert site_settings" ON public.site_settings FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Update site_settings" ON public.site_settings;
CREATE POLICY "Update site_settings" ON public.site_settings FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete site_settings" ON public.site_settings;
CREATE POLICY "Delete site_settings" ON public.site_settings FOR DELETE USING (true);
