-- 1. Add secure_pin to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS secure_pin TEXT;
