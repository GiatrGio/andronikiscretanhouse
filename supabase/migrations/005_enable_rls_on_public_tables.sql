-- Minimum fix for Supabase Security Advisor: enable Row Level Security on
-- public tables so they are no longer reported as RLS-disabled.

ALTER TABLE IF EXISTS public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.date_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.gallery_photos ENABLE ROW LEVEL SECURITY;
