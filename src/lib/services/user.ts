import { createClient } from "@supabase/supabase-js";
import { supabase as defaultSupabase } from "../supabase";

const supabaseUrl = process.env.VITE_SUPABASE_URL || "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// In secure server environments, use service_role client to bypass RLS for auth operations
const dbClient = serviceRoleKey
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false }
    })
  : defaultSupabase;

export interface UserProfile {
  id: string;
  phone: string;
  email?: string;
  full_name?: string;
  secure_pin?: string;
  created_at: string;
  last_login?: string;
}

export const userService = {
  /**
   * Find a user profile by phone number.
   */
  async findByPhone(phone: string): Promise<UserProfile | null> {
    const { data, error } = await dbClient
      .from("profiles")
      .select("*")
      .eq("phone", phone)
      .maybeSingle();

    if (error) {
      console.error(`Error finding profile for phone ${phone}:`, error);
      return null;
    }
    return data as UserProfile | null;
  },

  /**
   * Create a new user profile with a secure PIN hash.
   */
  async createUser(phone: string, pinHash: string): Promise<UserProfile | null> {
    const { data, error } = await dbClient
      .from("profiles")
      .insert({
        phone: phone,
        secure_pin: pinHash,
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error(`Error creating profile for phone ${phone}:`, error);
      return null;
    }
    return data as UserProfile;
  },

  /**
   * Update the user's last login timestamp.
   */
  async updateLastLogin(id: string): Promise<void> {
    const { error } = await dbClient
      .from("profiles")
      .update({ last_login: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      console.error(`Error updating last login for user ${id}:`, error);
    }
  },

  /**
   * Register a PIN if it's missing (for legacy profiles).
   */
  async registerPinIfMissing(id: string, pinHash: string): Promise<void> {
    const { error } = await dbClient
      .from("profiles")
      .update({ secure_pin: pinHash })
      .eq("id", id);

    if (error) {
      console.error(`Error registering PIN for user ${id}:`, error);
    }
  },

  /**
   * Find or create rate-limiting requests state for a phone number.
   */
  async getOtpRequests(phone: string): Promise<{ last_sent: string; request_count: number; hour_start: string; mock_otp?: string } | null> {
    const { data, error } = await dbClient
      .from("otp_requests")
      .select("last_sent, request_count, hour_start, mock_otp")
      .eq("phone", phone)
      .maybeSingle();

    if (error) {
      console.error(`Error fetching OTP requests for ${phone}:`, error);
      return null;
    }
    return data;
  },

  /**
   * Upsert OTP request data.
   */
  async saveOtpRequest(phone: string, data: { last_sent: string; request_count: number; hour_start: string; mock_otp?: string }): Promise<void> {
    const { error } = await dbClient
      .from("otp_requests")
      .upsert({
        phone,
        last_sent: data.last_sent,
        request_count: data.request_count,
        hour_start: data.hour_start,
        mock_otp: data.mock_otp
      }, { onConflict: "phone" });

    if (error) {
      console.error(`Error saving OTP request for ${phone}:`, error);
    }
  }
};
