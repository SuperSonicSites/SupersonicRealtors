import { z } from "zod";

// Enums
export const ListingStatusEnum = z.enum([
  "new_request",
  "processing",
  "live",
  "report_ready",
  "completed",
]);

export const AdTypeEnum = z.enum(["photo", "video"]);

// Client: Listing Creation (Wizard)
export const CreateListingSchema = z.object({
  address: z.string().min(5, "Address is required and must be descriptive."),
  listing_url: z.string().url("Must be a valid URL"),
  budget: z.string().min(1, "Please select a budget."),
  target_cities: z
    .string()
    .min(2, "Target cities are required.")
    .max(200, "Keep it concise (up to ~10 cities)."),
  ad_type: AdTypeEnum,
  realtor_report_url: z.string().url().optional().or(z.literal("")),
  description: z.string().optional(),
  photo_paths: z.array(z.string()).min(1, "At least one photo is required."),
});

// Admin: Update listing / stats
export const UpdateListingSchema = z.object({
  id: z.string().uuid(),
  status: ListingStatusEnum.optional(),
  fb_ad_preview_url: z.string().url().optional().or(z.literal("")),
  report_pdf_path: z.string().optional().or(z.literal("")),
  // Metrics are numbers, but form inputs might be strings initially
  stat_impressions: z.coerce.number().int().nonnegative().default(0),
  stat_clicks: z.coerce.number().int().nonnegative().default(0),
  stat_spend: z.coerce.number().nonnegative().default(0.0),
  stat_ctr: z.coerce.number().nonnegative().default(0.0),
});

// Onboarding: Profile info
export const ProfileOnboardingSchema = z.object({
  full_name: z.string().min(2, "Full name is required."),
  brokerage_name: z.string().min(2, "Brokerage name is required."),
  brokerage_logo_path: z.string().optional().or(z.literal("")),
});

export type CreateListingInput = z.infer<typeof CreateListingSchema>;
export type UpdateListingInput = z.infer<typeof UpdateListingSchema>;
export type ProfileOnboardingInput = z.infer<typeof ProfileOnboardingSchema>;
