export type UserGender = "woman" | "man" | "other";

export type PetGender = "female" | "male";

export type PetIntent = "playdate" | "mating" | "both";

export type SwipeDirection = "left" | "right";

export type ConversationType = "direct" | "group";

export type ConversationState = "active" | "archived";

export type MessageType = "text" | "photo";

export type MediaType = "image" | "video";

export type EnergyLevel = "low" | "medium" | "high";

export type NotificationChannel = "push";

export type EventStatus = 
  | "draft" 
  | "submitted" 
  | "approved" 
  | "rejected" 
  | "published" 
  | "cancelled" 
  | "completed";

export type AttendanceStatus = 
  | "confirmed" 
  | "waitlisted" 
  | "cancelled" 
  | "checked_in";

export type ReportStatus = 
  | "open" 
  | "in_review" 
  | "resolved" 
  | "dismissed";

export type AdminRole = "super_admin" | "moderator" | "content_manager";

export type CreatorRole = "creator";

export type TaxonomyType = "species" | "breed";

export type UserStatus = "active" | "restricted" | "banned";

export type SubscriptionStatus = 
  | "active" 
  | "expired" 
  | "cancelled" 
  | "grace_period";

export type SubscriptionProvider = "apple" | "google";

export type MediaEntityType = 
  | "owner_profile_photo" 
  | "pet_photo" 
  | "feed_image" 
  | "feed_video" 
  | "chat_photo" 
  | "event_cover";

export type ReportTargetType = 
  | "user" 
  | "pet" 
  | "post" 
  | "comment" 
  | "message" 
  | "event";

export type MatchStatus = "active" | "blocked" | "unmatched";

export const USER_GENDERS: UserGender[] = ["woman", "man", "other"];
export const PET_GENDERS: PetGender[] = ["female", "male"];
export const PET_INTENTS: PetIntent[] = ["playdate", "mating", "both"];
export const SWIPE_DIRECTIONS: SwipeDirection[] = ["left", "right"];
export const CONVERSATION_TYPES: ConversationType[] = ["direct", "group"];
export const CONVERSATION_STATES: ConversationState[] = ["active", "archived"];
export const MESSAGE_TYPES: MessageType[] = ["text", "photo"];
export const MEDIA_TYPES: MediaType[] = ["image", "video"];
export const ENERGY_LEVELS: EnergyLevel[] = ["low", "medium", "high"];
export const EVENT_STATUSES: EventStatus[] = [
  "draft",
  "submitted",
  "approved",
  "rejected",
  "published",
  "cancelled",
  "completed",
];
export const ATTENDANCE_STATUSES: AttendanceStatus[] = [
  "confirmed",
  "waitlisted",
  "cancelled",
  "checked_in",
];
export const REPORT_STATUSES: ReportStatus[] = ["open", "in_review", "resolved", "dismissed"];
export const ADMIN_ROLES: AdminRole[] = ["super_admin", "moderator", "content_manager"];
export const CREATOR_ROLES: CreatorRole[] = ["creator"];
export const TAXONOMY_TYPES: TaxonomyType[] = ["species", "breed"];
export const USER_STATUSES: UserStatus[] = ["active", "restricted", "banned"];
export const SUBSCRIPTION_STATUSES: SubscriptionStatus[] = [
  "active",
  "expired",
  "cancelled",
  "grace_period",
];
export const SUBSCRIPTION_PROVIDERS: SubscriptionProvider[] = ["apple", "google"];
