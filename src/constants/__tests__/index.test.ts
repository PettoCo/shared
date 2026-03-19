import { describe, it, expect } from "vitest";
import {
  APP_CONFIG,
  COMPATIBILITY_TAGS,
  ACTIVITY_TAGS,
  VENUE_CATEGORIES,
  REPORT_REASON_CODES,
  MATCH_COLORS,
  NAV_ITEMS,
  NAV_ORDER,
} from "../index";

describe("Constants", () => {
  describe("APP_CONFIG", () => {
    it("should have correct app name", () => {
      expect(APP_CONFIG.APP_NAME).toBe("Petto");
    });

    it("should enforce minimum age of 18", () => {
      expect(APP_CONFIG.MIN_AGE).toBe(18);
    });

    it("should allow 1-6 pet photos", () => {
      expect(APP_CONFIG.PET_PHOTOS_MIN).toBe(1);
      expect(APP_CONFIG.PET_PHOTOS_MAX).toBe(6);
    });

    it("should have reasonable distance defaults", () => {
      expect(APP_CONFIG.DISCOVERY_DEFAULT_DISTANCE_KM).toBeLessThanOrEqual(APP_CONFIG.DISCOVERY_MAX_DISTANCE_KM);
    });

    it("should have reasonable token expiry times", () => {
      expect(APP_CONFIG.ACCESS_TOKEN_EXPIRY_MINUTES).toBeLessThan(APP_CONFIG.REFRESH_TOKEN_EXPIRY_DAYS);
    });

    it("should have valid page sizes", () => {
      expect(APP_CONFIG.MESSAGES_PAGE_SIZE).toBeGreaterThan(0);
      expect(APP_CONFIG.FEED_PAGE_SIZE).toBeGreaterThan(0);
      expect(APP_CONFIG.EVENTS_PAGE_SIZE).toBeGreaterThan(0);
    });
  });

  describe("COMPATIBILITY_TAGS", () => {
    it("should be a non-empty array", () => {
      expect(COMPATIBILITY_TAGS.length).toBeGreaterThan(0);
    });

    it("should have unique values", () => {
      const unique = [...new Set(COMPATIBILITY_TAGS)];
      expect(unique).toHaveLength(COMPATIBILITY_TAGS.length);
    });

    it("should contain expected tags", () => {
      expect(COMPATIBILITY_TAGS).toContain("good_with_kids");
      expect(COMPATIBILITY_TAGS).toContain("good_with_dogs");
      expect(COMPATIBILITY_TAGS).toContain("good_with_cats");
    });
  });

  describe("ACTIVITY_TAGS", () => {
    it("should be a non-empty array", () => {
      expect(ACTIVITY_TAGS.length).toBeGreaterThan(0);
    });

    it("should have unique values", () => {
      const unique = [...new Set(ACTIVITY_TAGS)];
      expect(unique).toHaveLength(ACTIVITY_TAGS.length);
    });

    it("should contain expected tags", () => {
      expect(ACTIVITY_TAGS).toContain("walking");
      expect(ACTIVITY_TAGS).toContain("fetch");
    });
  });

  describe("VENUE_CATEGORIES", () => {
    it("should contain core categories", () => {
      expect(VENUE_CATEGORIES).toContain("cafe");
      expect(VENUE_CATEGORIES).toContain("park");
      expect(VENUE_CATEGORIES).toContain("pub");
    });
  });

  describe("REPORT_REASON_CODES", () => {
    it("should contain expected reasons", () => {
      expect(REPORT_REASON_CODES).toContain("spam");
      expect(REPORT_REASON_CODES).toContain("harassment");
      expect(REPORT_REASON_CODES).toContain("animal_abuse");
    });
  });

  describe("MATCH_COLORS", () => {
    it("should have woman-woman pink color", () => {
      expect(MATCH_COLORS.WOMAN_WOMAN).toBe("#FF69B4");
    });

    it("should have man-man blue color", () => {
      expect(MATCH_COLORS.MAN_MAN).toBe("#4169E1");
    });

    it("should have woman-man red color", () => {
      expect(MATCH_COLORS.WOMAN_MAN).toBe("#DC143C");
    });

    it("should have other-involved yellow color", () => {
      expect(MATCH_COLORS.OTHER_INVOLVED).toBe("#FFD700");
    });

    it("should have valid hex colors", () => {
      const hexPattern = /^#[0-9A-Fa-f]{6}$/;
      Object.values(MATCH_COLORS).forEach((color) => {
        expect(color).toMatch(hexPattern);
      });
    });
  });

  describe("NAV_ITEMS", () => {
    it("should have exactly 5 nav items", () => {
      expect(Object.keys(NAV_ITEMS)).toHaveLength(5);
    });

    it("should have correct nav items", () => {
      expect(NAV_ITEMS.HOME).toBe("home");
      expect(NAV_ITEMS.EXPLORE).toBe("explore");
      expect(NAV_ITEMS.MATCH).toBe("match");
      expect(NAV_ITEMS.CHAT).toBe("chat");
      expect(NAV_ITEMS.PROFILE).toBe("profile");
    });
  });

  describe("NAV_ORDER", () => {
    it("should have exactly 5 items", () => {
      expect(NAV_ORDER).toHaveLength(5);
    });

    it("should follow the locked order: Home, Explore, Match, Chat, Profile", () => {
      expect(NAV_ORDER).toEqual([
        "home",
        "explore",
        "match",
        "chat",
        "profile",
      ]);
    });
  });
});
