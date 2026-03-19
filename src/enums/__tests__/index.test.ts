import { describe, it, expect } from "vitest";
import {
  USER_GENDERS,
  PET_GENDERS,
  PET_INTENTS,
  SWIPE_DIRECTIONS,
  CONVERSATION_TYPES,
  CONVERSATION_STATES,
  MESSAGE_TYPES,
  MEDIA_TYPES,
  ENERGY_LEVELS,
  EVENT_STATUSES,
  ATTENDANCE_STATUSES,
  REPORT_STATUSES,
  ADMIN_ROLES,
  CREATOR_ROLES,
  TAXONOMY_TYPES,
  USER_STATUSES,
  SUBSCRIPTION_STATUSES,
  SUBSCRIPTION_PROVIDERS,
} from "../index";

describe("Enums", () => {
  describe("USER_GENDERS", () => {
    it("should have exactly 3 values", () => {
      expect(USER_GENDERS).toHaveLength(3);
    });

    it("should contain woman, man, other", () => {
      expect(USER_GENDERS).toContain("woman");
      expect(USER_GENDERS).toContain("man");
      expect(USER_GENDERS).toContain("other");
    });
  });

  describe("PET_GENDERS", () => {
    it("should have exactly 2 values", () => {
      expect(PET_GENDERS).toHaveLength(2);
    });

    it("should contain female and male", () => {
      expect(PET_GENDERS).toContain("female");
      expect(PET_GENDERS).toContain("male");
    });
  });

  describe("PET_INTENTS", () => {
    it("should have exactly 3 values", () => {
      expect(PET_INTENTS).toHaveLength(3);
    });

    it("should contain playdate, mating, both", () => {
      expect(PET_INTENTS).toContain("playdate");
      expect(PET_INTENTS).toContain("mating");
      expect(PET_INTENTS).toContain("both");
    });
  });

  describe("SWIPE_DIRECTIONS", () => {
    it("should have exactly 2 values", () => {
      expect(SWIPE_DIRECTIONS).toHaveLength(2);
    });

    it("should contain left and right", () => {
      expect(SWIPE_DIRECTIONS).toContain("left");
      expect(SWIPE_DIRECTIONS).toContain("right");
    });
  });

  describe("CONVERSATION_TYPES", () => {
    it("should have exactly 2 values", () => {
      expect(CONVERSATION_TYPES).toHaveLength(2);
    });

    it("should contain direct and group", () => {
      expect(CONVERSATION_TYPES).toContain("direct");
      expect(CONVERSATION_TYPES).toContain("group");
    });
  });

  describe("ENERGY_LEVELS", () => {
    it("should have exactly 3 values", () => {
      expect(ENERGY_LEVELS).toHaveLength(3);
    });

    it("should contain low, medium, high", () => {
      expect(ENERGY_LEVELS).toContain("low");
      expect(ENERGY_LEVELS).toContain("medium");
      expect(ENERGY_LEVELS).toContain("high");
    });
  });

  describe("EVENT_STATUSES", () => {
    it("should have exactly 7 values", () => {
      expect(EVENT_STATUSES).toHaveLength(7);
    });

    it("should contain all expected statuses", () => {
      expect(EVENT_STATUSES).toEqual(
        expect.arrayContaining([
          "draft", "submitted", "approved", "rejected", "published", "cancelled", "completed",
        ])
      );
    });
  });

  describe("ATTENDANCE_STATUSES", () => {
    it("should have exactly 4 values", () => {
      expect(ATTENDANCE_STATUSES).toHaveLength(4);
    });
  });

  describe("ADMIN_ROLES", () => {
    it("should have exactly 3 values", () => {
      expect(ADMIN_ROLES).toHaveLength(3);
    });

    it("should contain all expected roles", () => {
      expect(ADMIN_ROLES).toEqual(
        expect.arrayContaining(["super_admin", "moderator", "content_manager"])
      );
    });
  });

  describe("TAXONOMY_TYPES", () => {
    it("should have exactly 2 values", () => {
      expect(TAXONOMY_TYPES).toHaveLength(2);
    });

    it("should contain species and breed", () => {
      expect(TAXONOMY_TYPES).toContain("species");
      expect(TAXONOMY_TYPES).toContain("breed");
    });
  });

  describe("REPORT_STATUSES", () => {
    it("should have exactly 4 values", () => {
      expect(REPORT_STATUSES).toHaveLength(4);
    });
  });

  describe("USER_STATUSES", () => {
    it("should have exactly 3 values", () => {
      expect(USER_STATUSES).toHaveLength(3);
    });

    it("should contain active, restricted, banned", () => {
      expect(USER_STATUSES).toContain("active");
      expect(USER_STATUSES).toContain("restricted");
      expect(USER_STATUSES).toContain("banned");
    });
  });

  describe("SUBSCRIPTION_PROVIDERS", () => {
    it("should contain apple and google", () => {
      expect(SUBSCRIPTION_PROVIDERS).toContain("apple");
      expect(SUBSCRIPTION_PROVIDERS).toContain("google");
    });
  });
});
