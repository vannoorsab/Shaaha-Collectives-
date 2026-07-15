-- 1. Add last_login to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_login TIMESTAMP WITH TIME ZONE;

-- 2. Create otp_requests table for rate-limiting and cooldown tracking
CREATE TABLE IF NOT EXISTS public.otp_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone TEXT UNIQUE NOT NULL,
    last_sent TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    request_count INT DEFAULT 1,
    hour_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    mock_otp TEXT
);

-- 3. Enable RLS (Row Level Security) and setup policies
ALTER TABLE public.otp_requests ENABLE ROW LEVEL SECURITY;

-- Block public select/insert/update on otp_requests
CREATE POLICY "Block public access to otp_requests"
    ON public.otp_requests
    FOR ALL
    TO public
    USING (false)
    WITH CHECK (false);

-- Enable Service Role access (for our secure server endpoints)
CREATE POLICY "Allow service_role full access"
    ON public.otp_requests
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);
