export const APP_CONFIG = {
  APP_NAME: "Petto",
  MIN_AGE: 18,
  PET_PHOTOS_MIN: 1,
  PET_PHOTOS_MAX: 6,
  DISCOVERY_DEFAULT_DISTANCE_KM: 50,
  DISCOVERY_MAX_DISTANCE_KM: 500,
  DISCOVERY_CANDIDATES_LIMIT: 20,
  MESSAGES_PAGE_SIZE: 50,
  FEED_PAGE_SIZE: 20,
  EVENTS_PAGE_SIZE: 20,
  ACCESS_TOKEN_EXPIRY_MINUTES: 15,
  REFRESH_TOKEN_EXPIRY_DAYS: 30,
  OTP_EXPIRY_MINUTES: 5,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  BIO_MAX_LENGTH: 500,
  POST_BODY_MAX_LENGTH: 5000,
  COMMENT_BODY_MAX_LENGTH: 1000,
  EVENT_DESCRIPTION_MAX_LENGTH: 5000,
  EVENT_TITLE_MAX_LENGTH: 200,
} as const;

export const COMPATIBILITY_TAGS = [
  "good_with_kids",
  "good_with_dogs",
  "good_with_cats",
  "good_with_small_animals",
  "good_with_elderly",
  "good_with_beginners",
  "needs_experienced_owner",
  "high_prey_drive",
] as const;

export const ACTIVITY_TAGS = [
  "walking",
  "running",
  "hiking",
  "swimming",
  "frisbee",
  "fetch",
  "agility",
  "training",
  "socializing",
  "cuddling",
  "playing",
  "napping",
] as const;

export const VENUE_CATEGORIES = [
  "cafe",
  "bar",
  "pub",
  "garden",
  "park",
  "beach",
  "restaurant",
  "hotel",
  "shop",
  "vet",
  "groomer",
  "training_center",
] as const;

export const REPORT_REASON_CODES = [
  "spam",
  "harassment",
  "hate_speech",
  "violence",
  "nudity",
  "scam",
  "fake_profile",
  "inappropriate_content",
  "animal_abuse",
  "other",
] as const;

export const MATCH_COLORS = {
  WOMAN_WOMAN: "#FF69B4",
  MAN_MAN: "#4169E1",
  WOMAN_MAN: "#DC143C",
  OTHER_INVOLVED: "#FFD700",
} as const;

export const NAV_ITEMS = {
  HOME: "home",
  EXPLORE: "explore",
  MATCH: "match",
  CHAT: "chat",
  PROFILE: "profile",
} as const;

export const NAV_ORDER = [
  NAV_ITEMS.HOME,
  NAV_ITEMS.EXPLORE,
  NAV_ITEMS.MATCH,
  NAV_ITEMS.CHAT,
  NAV_ITEMS.PROFILE,
] as const;
