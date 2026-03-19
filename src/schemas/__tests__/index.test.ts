import { describe, it, expect } from "vitest";
import {
  registerSchema,
  loginPasswordSchema,
  otpRequestSchema,
  otpVerifySchema,
  updateProfileSchema,
  createPetSchema,
  updatePetSchema,
  discoveryQuerySchema,
  swipeSchema,
  sendMessageSchema,
  createPostSchema,
  reportSchema,
  mediaUploadSchema,
  updatePrivacySchema,
  updateNotificationPreferencesSchema,
  createEventSchema,
} from "../index";

describe("Auth Schemas", () => {
  describe("registerSchema", () => {
    const validInput = {
      email: "test@example.com",
      password: "strongpassword123",
      phone_number: "+447700900123",
      first_name: "John",
      last_name: "Doe",
      date_of_birth: "1995-04-10",
      gender: "man" as const,
    };

    it("should validate correct input", () => {
      const result = registerSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const result = registerSchema.safeParse({ ...validInput, email: "invalid" });
      expect(result.success).toBe(false);
    });

    it("should reject short password", () => {
      const result = registerSchema.safeParse({ ...validInput, password: "short" });
      expect(result.success).toBe(false);
    });

    it("should reject invalid date format", () => {
      const result = registerSchema.safeParse({ ...validInput, date_of_birth: "10-04-1995" });
      expect(result.success).toBe(false);
    });

    it("should reject invalid gender", () => {
      const result = registerSchema.safeParse({ ...validInput, gender: "unknown" });
      expect(result.success).toBe(false);
    });

    it("should reject empty first_name", () => {
      const result = registerSchema.safeParse({ ...validInput, first_name: "" });
      expect(result.success).toBe(false);
    });

    it("should reject empty last_name", () => {
      const result = registerSchema.safeParse({ ...validInput, last_name: "" });
      expect(result.success).toBe(false);
    });
  });

  describe("loginPasswordSchema", () => {
    it("should validate correct input", () => {
      const result = loginPasswordSchema.safeParse({
        email: "test@example.com",
        password: "anypassword",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const result = loginPasswordSchema.safeParse({
        email: "notanemail",
        password: "anypassword",
      });
      expect(result.success).toBe(false);
    });

    it("should reject empty password", () => {
      const result = loginPasswordSchema.safeParse({
        email: "test@example.com",
        password: "",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("otpRequestSchema", () => {
    it("should validate correct phone number", () => {
      const result = otpRequestSchema.safeParse({ phone_number: "+447700900123" });
      expect(result.success).toBe(true);
    });

    it("should reject too short phone number", () => {
      const result = otpRequestSchema.safeParse({ phone_number: "123" });
      expect(result.success).toBe(false);
    });
  });

  describe("otpVerifySchema", () => {
    it("should validate correct OTP input", () => {
      const result = otpVerifySchema.safeParse({
        phone_number: "+447700900123",
        otp_code: "123456",
      });
      expect(result.success).toBe(true);
    });

    it("should reject wrong length OTP", () => {
      const result = otpVerifySchema.safeParse({
        phone_number: "+447700900123",
        otp_code: "12345",
      });
      expect(result.success).toBe(false);
    });
  });
});

describe("Profile Schemas", () => {
  describe("updateProfileSchema", () => {
    it("should accept partial update with first_name", () => {
      const result = updateProfileSchema.safeParse({ first_name: "Jane" });
      expect(result.success).toBe(true);
    });

    it("should accept empty object", () => {
      const result = updateProfileSchema.safeParse({});
      expect(result.success).toBe(true);
    });

    it("should reject invalid gender", () => {
      const result = updateProfileSchema.safeParse({ gender: "invalid" });
      expect(result.success).toBe(false);
    });

    it("should reject too long bio", () => {
      const result = updateProfileSchema.safeParse({ bio: "a".repeat(501) });
      expect(result.success).toBe(false);
    });
  });
});

describe("Pet Schemas", () => {
  describe("createPetSchema", () => {
    const validInput = {
      name: "Buddy",
      species_taxonomy_id: "550e8400-e29b-41d4-a716-446655440000",
      breed_taxonomy_id: "550e8400-e29b-41d4-a716-446655440001",
      gender: "male" as const,
      age_years: 3,
      energy_level: "high" as const,
      compatibility_tags: ["good_with_kids"],
      favorite_activities: ["walking", "fetch"],
      intent: "playdate" as const,
    };

    it("should validate correct input", () => {
      const result = createPetSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should reject invalid UUID", () => {
      const result = createPetSchema.safeParse({
        ...validInput,
        species_taxonomy_id: "not-a-uuid",
      });
      expect(result.success).toBe(false);
    });

    it("should reject negative age", () => {
      const result = createPetSchema.safeParse({ ...validInput, age_years: -1 });
      expect(result.success).toBe(false);
    });

    it("should reject too many compatibility_tags", () => {
      const result = createPetSchema.safeParse({
        ...validInput,
        compatibility_tags: Array(21).fill("tag"),
      });
      expect(result.success).toBe(false);
    });

    it("should reject invalid energy level", () => {
      const result = createPetSchema.safeParse({
        ...validInput,
        energy_level: "extreme",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("updatePetSchema", () => {
    it("should accept partial update", () => {
      const result = updatePetSchema.safeParse({ name: "New Name" });
      expect(result.success).toBe(true);
    });
  });
});

describe("Discovery Schemas", () => {
  describe("discoveryQuerySchema", () => {
    const validInput = {
      active_pet_id: "550e8400-e29b-41d4-a716-446655440000",
      distance_km: 25,
    };

    it("should validate correct input with only required fields", () => {
      const result = discoveryQuerySchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should validate with all optional fields", () => {
      const result = discoveryQuerySchema.safeParse({
        ...validInput,
        breed_ids: ["550e8400-e29b-41d4-a716-446655440001"],
        age_min: 1,
        age_max: 5,
        energy_levels: ["low", "medium"],
        activity_tags: ["walking"],
        compatibility_tags: ["good_with_kids"],
      });
      expect(result.success).toBe(true);
    });

    it("should reject distance_km of 0", () => {
      const result = discoveryQuerySchema.safeParse({ ...validInput, distance_km: 0 });
      expect(result.success).toBe(false);
    });

    it("should reject too many breed_ids", () => {
      const result = discoveryQuerySchema.safeParse({
        ...validInput,
        breed_ids: Array(11).fill("550e8400-e29b-41d4-a716-446655440000"),
      });
      expect(result.success).toBe(false);
    });
  });

  describe("swipeSchema", () => {
    const validInput = {
      source_pet_id: "550e8400-e29b-41d4-a716-446655440000",
      target_pet_id: "550e8400-e29b-41d4-a716-446655440001",
      direction: "right" as const,
    };

    it("should validate correct input", () => {
      const result = swipeSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should accept left direction", () => {
      const result = swipeSchema.safeParse({ ...validInput, direction: "left" });
      expect(result.success).toBe(true);
    });

    it("should reject invalid direction", () => {
      const result = swipeSchema.safeParse({ ...validInput, direction: "up" });
      expect(result.success).toBe(false);
    });
  });
});

describe("Message Schemas", () => {
  describe("sendMessageSchema", () => {
    it("should validate text message with body", () => {
      const result = sendMessageSchema.safeParse({
        type: "text",
        body_text: "Hello!",
      });
      expect(result.success).toBe(true);
    });

    it("should validate photo message with media_id", () => {
      const result = sendMessageSchema.safeParse({
        type: "photo",
        media_id: "550e8400-e29b-41d4-a716-446655440000",
      });
      expect(result.success).toBe(true);
    });

    it("should reject text message without body", () => {
      const result = sendMessageSchema.safeParse({ type: "text" });
      expect(result.success).toBe(false);
    });

    it("should reject photo message without media_id", () => {
      const result = sendMessageSchema.safeParse({ type: "photo" });
      expect(result.success).toBe(false);
    });

    it("should reject invalid message type", () => {
      const result = sendMessageSchema.safeParse({ type: "video" });
      expect(result.success).toBe(false);
    });
  });
});

describe("Feed Schemas", () => {
  describe("createPostSchema", () => {
    it("should validate text-only post", () => {
      const result = createPostSchema.safeParse({ body_text: "Hello world!" });
      expect(result.success).toBe(true);
    });

    it("should validate media-only post", () => {
      const result = createPostSchema.safeParse({
        media: [{ media_id: "550e8400-e29b-41d4-a716-446655440000", media_type: "image" }],
      });
      expect(result.success).toBe(true);
    });

    it("should validate post with text and media", () => {
      const result = createPostSchema.safeParse({
        body_text: "Check this out!",
        media: [{ media_id: "550e8400-e29b-41d4-a716-446655440000", media_type: "image" }],
      });
      expect(result.success).toBe(true);
    });

    it("should reject empty post", () => {
      const result = createPostSchema.safeParse({});
      expect(result.success).toBe(false);
    });

    it("should reject too long body", () => {
      const result = createPostSchema.safeParse({ body_text: "a".repeat(5001) });
      expect(result.success).toBe(false);
    });
  });
});

describe("Media Schemas", () => {
  describe("mediaUploadSchema", () => {
    it("should validate jpeg upload", () => {
      const result = mediaUploadSchema.safeParse({
        entity_type: "pet_photo",
        content_type: "image/jpeg",
        file_name: "buddy.jpg",
      });
      expect(result.success).toBe(true);
    });

    it("should validate png upload", () => {
      const result = mediaUploadSchema.safeParse({
        entity_type: "feed_image",
        content_type: "image/png",
        file_name: "post.png",
      });
      expect(result.success).toBe(true);
    });

    it("should validate mp4 upload", () => {
      const result = mediaUploadSchema.safeParse({
        entity_type: "feed_video",
        content_type: "video/mp4",
        file_name: "video.mp4",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid content type", () => {
      const result = mediaUploadSchema.safeParse({
        entity_type: "pet_photo",
        content_type: "application/pdf",
        file_name: "doc.pdf",
      });
      expect(result.success).toBe(false);
    });

    it("should reject empty file name", () => {
      const result = mediaUploadSchema.safeParse({
        entity_type: "pet_photo",
        content_type: "image/jpeg",
        file_name: "",
      });
      expect(result.success).toBe(false);
    });
  });
});

describe("Event Schemas", () => {
  describe("createEventSchema", () => {
    const validInput = {
      title: "Dog Park Meetup",
      description: "A fun meetup at the park!",
      start_at: "2026-04-10T14:00:00Z",
      end_at: "2026-04-10T16:00:00Z",
      allowed_species: ["550e8400-e29b-41d4-a716-446655440000"],
      allowed_owner_genders: [],
      capacity: 30,
      waitlist_enabled: true,
    };

    it("should validate correct input", () => {
      const result = createEventSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should reject start_at after end_at", () => {
      const result = createEventSchema.safeParse({
        ...validInput,
        start_at: "2026-04-10T16:00:00Z",
        end_at: "2026-04-10T14:00:00Z",
      });
      expect(result.success).toBe(false);
    });

    it("should reject capacity of 0", () => {
      const result = createEventSchema.safeParse({ ...validInput, capacity: 0 });
      expect(result.success).toBe(false);
    });

    it("should reject empty title", () => {
      const result = createEventSchema.safeParse({ ...validInput, title: "" });
      expect(result.success).toBe(false);
    });
  });
});

describe("Report Schema", () => {
  describe("reportSchema", () => {
    it("should validate correct input", () => {
      const result = reportSchema.safeParse({
        target_type: "post",
        target_id: "550e8400-e29b-41d4-a716-446655440000",
        reason_code: "harassment",
        details: "Abusive content",
      });
      expect(result.success).toBe(true);
    });

    it("should validate without details", () => {
      const result = reportSchema.safeParse({
        target_type: "user",
        target_id: "550e8400-e29b-41d4-a716-446655440000",
        reason_code: "spam",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid target_type", () => {
      const result = reportSchema.safeParse({
        target_type: "invalid",
        target_id: "550e8400-e29b-41d4-a716-446655440000",
        reason_code: "spam",
      });
      expect(result.success).toBe(false);
    });
  });
});

describe("Privacy Schema", () => {
  describe("updatePrivacySchema", () => {
    it("should accept empty object", () => {
      const result = updatePrivacySchema.safeParse({});
      expect(result.success).toBe(true);
    });

    it("should accept profile_visibility change", () => {
      const result = updatePrivacySchema.safeParse({ profile_visibility: "private" });
      expect(result.success).toBe(true);
    });

    it("should reject invalid visibility", () => {
      const result = updatePrivacySchema.safeParse({ profile_visibility: "everyone" });
      expect(result.success).toBe(false);
    });
  });
});

describe("Notification Preferences Schema", () => {
  describe("updateNotificationPreferencesSchema", () => {
    it("should accept empty object", () => {
      const result = updateNotificationPreferencesSchema.safeParse({});
      expect(result.success).toBe(true);
    });

    it("should accept boolean toggles", () => {
      const result = updateNotificationPreferencesSchema.safeParse({
        new_match_enabled: false,
        direct_message_enabled: true,
      });
      expect(result.success).toBe(true);
    });

    it("should reject non-boolean values", () => {
      const result = updateNotificationPreferencesSchema.safeParse({
        new_match_enabled: "yes",
      });
      expect(result.success).toBe(false);
    });
  });
});
