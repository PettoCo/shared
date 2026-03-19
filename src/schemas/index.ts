import { z } from "zod";

export const userGenderSchema = z.enum(["woman", "man", "other"]);
export const petGenderSchema = z.enum(["female", "male"]);
export const petIntentSchema = z.enum(["playdate", "mating", "both"]);
export const swipeDirectionSchema = z.enum(["left", "right"]);
export const conversationTypeSchema = z.enum(["direct", "group"]);
export const conversationStateSchema = z.enum(["active", "archived"]);
export const messageTypeSchema = z.enum(["text", "photo"]);
export const mediaTypeSchema = z.enum(["image", "video"]);
export const energyLevelSchema = z.enum(["low", "medium", "high"]);
export const eventStatusSchema = z.enum([
  "draft",
  "submitted",
  "approved",
  "rejected",
  "published",
  "cancelled",
  "completed",
]);
export const attendanceStatusSchema = z.enum([
  "confirmed",
  "waitlisted",
  "cancelled",
  "checked_in",
]);
export const reportStatusSchema = z.enum(["open", "in_review", "resolved", "dismissed"]);
export const adminRoleSchema = z.enum(["super_admin", "moderator", "content_manager"]);
export const creatorRoleSchema = z.enum(["creator"]);
export const taxonomyTypeSchema = z.enum(["species", "breed"]);
export const userStatusSchema = z.enum(["active", "restricted", "banned"]);
export const subscriptionStatusSchema = z.enum([
  "active",
  "expired",
  "cancelled",
  "grace_period",
]);
export const subscriptionProviderSchema = z.enum(["apple", "google"]);
export const mediaEntityTypeSchema = z.enum([
  "owner_profile_photo",
  "pet_photo",
  "feed_image",
  "feed_video",
  "chat_photo",
  "event_cover",
]);
export const reportTargetTypeSchema = z.enum([
  "user",
  "pet",
  "post",
  "comment",
  "message",
  "event",
]);

export const uuidSchema = z.string().uuid();
export const emailSchema = z.string().email();
export const phoneSchema = z.string().min(10).max(20);
export const passwordSchema = z.string().min(8).max(128);
export const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const dateTimeSchema = z.string().datetime();

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  phone_number: phoneSchema,
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  date_of_birth: dateSchema,
  gender: userGenderSchema,
});

export const loginPasswordSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
});

export const otpRequestSchema = z.object({
  phone_number: phoneSchema,
});

export const otpVerifySchema = z.object({
  phone_number: phoneSchema,
  otp_code: z.string().length(6),
});

export const refreshSchema = z.object({
  refresh_token: z.string().min(1),
});

export const updateProfileSchema = z.object({
  first_name: z.string().min(1).max(100).optional(),
  last_name: z.string().min(1).max(100).optional(),
  gender: userGenderSchema.optional(),
  profile_photo_media_id: uuidSchema.optional(),
  city_label: z.string().max(100).optional(),
  bio: z.string().max(500).optional(),
});

export const createPetSchema = z.object({
  name: z.string().min(1).max(100),
  species_taxonomy_id: uuidSchema,
  breed_taxonomy_id: uuidSchema,
  gender: petGenderSchema,
  age_years: z.number().int().min(0).max(50),
  energy_level: energyLevelSchema,
  compatibility_tags: z.array(z.string()).max(20),
  favorite_activities: z.array(z.string()).max(20),
  intent: petIntentSchema,
});

export const updatePetSchema = createPetSchema.partial();

export const discoveryQuerySchema = z.object({
  active_pet_id: uuidSchema,
  distance_km: z.number().int().min(1).max(500),
  breed_ids: z.array(uuidSchema).max(10).optional(),
  age_min: z.number().int().min(0).max(50).optional(),
  age_max: z.number().int().min(0).max(50).optional(),
  energy_levels: z.array(energyLevelSchema).max(3).optional(),
  activity_tags: z.array(z.string()).max(20).optional(),
  compatibility_tags: z.array(z.string()).max(20).optional(),
});

export const swipeSchema = z.object({
  source_pet_id: uuidSchema,
  target_pet_id: uuidSchema,
  direction: swipeDirectionSchema,
});

export const sendMessageSchema = z.object({
  type: messageTypeSchema,
  body_text: z.string().max(5000).optional(),
  media_id: uuidSchema.optional(),
}).refine(
  (data) => {
    if (data.type === "text") return !!data.body_text;
    if (data.type === "photo") return !!data.media_id;
    return false;
  },
  { message: "Invalid message payload for type" }
);

export const createPostSchema = z.object({
  body_text: z.string().max(5000).optional(),
  media: z.array(z.object({
    media_id: uuidSchema,
    media_type: mediaTypeSchema,
  })).max(10).optional(),
}).refine(
  (data) => data.body_text || (data.media && data.media.length > 0),
  { message: "Post must have body_text or media" }
);

export const reportSchema = z.object({
  target_type: reportTargetTypeSchema,
  target_id: uuidSchema,
  reason_code: z.string().min(1).max(50),
  details: z.string().max(1000).optional(),
});

export const mediaUploadSchema = z.object({
  entity_type: mediaEntityTypeSchema,
  content_type: z.string().regex(/^image\/(jpeg|png|webp|gif)$|^video\/(mp4|webm)$/),
  file_name: z.string().min(1).max(255),
});

export const updatePrivacySchema = z.object({
  profile_visibility: z.enum(["public", "matches_only", "private"]).optional(),
  pet_detail_visibility: z.enum(["public", "matches_only"]).optional(),
  feed_activity_visibility: z.boolean().optional(),
  location_visibility: z.enum(["full", "city_only", "hidden"]).optional(),
});

export const updateNotificationPreferencesSchema = z.object({
  new_match_enabled: z.boolean().optional(),
  direct_message_enabled: z.boolean().optional(),
  group_message_enabled: z.boolean().optional(),
  event_reminder_enabled: z.boolean().optional(),
  event_update_enabled: z.boolean().optional(),
  social_activity_enabled: z.boolean().optional(),
  system_notification_enabled: z.boolean().optional(),
});

export const rsvpSchema = z.object({});

export const createEventSchema = z.object({
  venue_id: uuidSchema.optional(),
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(5000),
  cover_media_id: uuidSchema.optional(),
  start_at: dateTimeSchema,
  end_at: dateTimeSchema,
  allowed_species: z.array(uuidSchema),
  allowed_owner_genders: z.array(userGenderSchema),
  capacity: z.number().int().min(1).max(10000),
  waitlist_enabled: z.boolean(),
}).refine(
  (data) => new Date(data.start_at) < new Date(data.end_at),
  { message: "start_at must be before end_at" }
);
