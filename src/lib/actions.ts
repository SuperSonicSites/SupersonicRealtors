"use server";

import { CreateListingSchema, UpdateListingSchema, ProfileOnboardingSchema } from "./schemas";
import { createServerSupabase, createServiceSupabase } from "./supabase";

export async function saveOnboarding(input: unknown) {
  const data = ProfileOnboardingSchema.parse(input);
  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: data.full_name,
      brokerage_name: data.brokerage_name,
      brokerage_logo_path: data.brokerage_logo_path || null,
    })
    .eq("id", user.id);

  if (error) throw new Error(error.message);
  return { ok: true };
}

export async function createListing(input: unknown) {
  const data = CreateListingSchema.parse(input);
  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase.from("listings").insert({
    user_id: user.id,
    address: data.address,
    listing_url: data.listing_url,
    budget: data.budget,
    target_cities: data.target_cities,
    ad_type: data.ad_type,
    realtor_report_url: data.realtor_report_url || null,
    description: data.description || null,
    photo_paths: data.photo_paths,
    status: "new_request",
  });

  if (error) throw new Error(error.message);
  return { ok: true };
}

export async function updateListing(input: unknown) {
  const data = UpdateListingSchema.parse(input);
  const supabase = createServerSupabase();

  const { error } = await supabase
    .from("listings")
    .update({
      status: data.status,
      fb_ad_preview_url: data.fb_ad_preview_url || null,
      report_pdf_path: data.report_pdf_path || null,
      stat_impressions: data.stat_impressions,
      stat_clicks: data.stat_clicks,
      stat_spend: data.stat_spend,
      stat_ctr: data.stat_ctr,
    })
    .eq("id", data.id);

  if (error) throw new Error(error.message);
  return { ok: true };
}

export async function updateStatus(id: string, status: string) {
  const supabase = createServerSupabase();
  const { error } = await supabase.from("listings").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  return { ok: true };
}

export async function setAdminRole(userId: string) {
  const service = createServiceSupabase();
  const { error } = await service.from("profiles").update({ role: "admin" }).eq("id", userId);
  if (error) throw new Error(error.message);
  return { ok: true };
}

export async function sendMagicLink(input: FormData) {
  const email = input.get("email");
  if (typeof email !== "string" || !email) {
    return { ok: false, message: "Email is required" };
  }

  const supabase = createServerSupabase();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const redirectTo = `${origin}/auth/callback`;

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
    },
  });

  if (error) {
    return { ok: false, message: error.message };
  }
  return { ok: true, message: "Check your email for the magic link." };
}
