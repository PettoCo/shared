import type {
  UserGender,
  PetGender,
  PetIntent,
  EnergyLevel,
  ConversationType,
  ConversationState,
  MessageType,
  MediaType,
  EventStatus,
  AttendanceStatus,
  ReportStatus,
  AdminRole,
  CreatorRole,
  TaxonomyType,
  UserStatus,
  SubscriptionStatus,
  SubscriptionProvider,
  MediaEntityType,
  ReportTargetType,
  MatchStatus,
} from "../enums";

export interface User {
  id: string;
  email: string;
  phone_number: string;
  phone_verified: boolean;
  gender: UserGender;
  date_of_birth: string;
  status: UserStatus;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OwnerProfile {
  user_id: string;
  first_name: string;
  last_name: string;
  age: number;
  profile_photo_url: string;
  city_label: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface Pet {
  id: string;
  owner_user_id: string;
  name: string;
  species_taxonomy_id: string;
  breed_taxonomy_id: string;
  gender: PetGender;
  age_years: number;
  energy_level: EnergyLevel;
  compatibility_tags: string[];
  favorite_activities: string[];
  intent: PetIntent;
  is_active_for_matching: boolean;
  is_match_eligible: boolean;
  created_at: string;
  updated_at: string;
}

export interface PetPhoto {
  id: string;
  pet_id: string;
  media_id: string;
  url: string;
  sort_order: number;
  is_primary: boolean;
}

export interface PetWithPhotos extends Pet {
  photos: PetPhoto[];
}

export interface Taxonomy {
  id: string;
  type: TaxonomyType;
  key: string;
  label: string;
  parent_id: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface DiscoveryFilter {
  active_pet_id: string;
  distance_km: number;
  breed_ids?: string[];
  age_min?: number;
  age_max?: number;
  energy_levels?: EnergyLevel[];
  activity_tags?: string[];
  compatibility_tags?: string[];
}

export interface Swipe {
  id: string;
  source_user_id: string;
  source_pet_id: string;
  target_user_id: string;
  target_pet_id: string;
  direction: "left" | "right";
  created_at: string;
}

export interface Match {
  id: string;
  user_a_id: string;
  user_b_id: string;
  pet_a_id: string;
  pet_b_id: string;
  status: MatchStatus;
  direct_conversation_id: string;
  matched_at: string;
}

export interface Conversation {
  id: string;
  type: ConversationType;
  state: ConversationState;
  match_id: string | null;
  event_id: string | null;
  title: string | null;
  created_at: string;
  archived_at: string | null;
}

export interface ConversationParticipant {
  conversation_id: string;
  user_id: string;
  joined_at: string;
  left_at: string | null;
  last_read_message_id: string | null;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_user_id: string;
  type: MessageType;
  body_text: string | null;
  media_url: string | null;
  created_at: string;
  deleted_at: string | null;
}

export interface FeedPost {
  id: string;
  author_user_id: string;
  body_text: string | null;
  visibility: string;
  like_count: number;
  comment_count: number;
  save_count: number;
  created_at: string;
  edited_at: string | null;
}

export interface FeedPostMedia {
  id: string;
  post_id: string;
  media_id: string;
  url: string;
  media_type: MediaType;
  sort_order: number;
}

export interface FeedPostWithMedia extends FeedPost {
  media: FeedPostMedia[];
  author: {
    id: string;
    first_name: string;
    last_name: string;
    profile_photo_url: string;
  };
  is_liked: boolean;
  is_saved: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  author_user_id: string;
  body_text: string;
  created_at: string;
}

export interface SavedPost {
  user_id: string;
  post_id: string;
  created_at: string;
}

export interface Follow {
  follower_user_id: string;
  followed_user_id: string;
  created_at: string;
}

export interface Venue {
  id: string;
  category: string;
  name: string;
  description: string | null;
  address_label: string;
  latitude: number;
  longitude: number;
  is_pet_friendly: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Event {
  id: string;
  venue_id: string | null;
  creator_user_id: string | null;
  created_by_admin_user_id: string | null;
  title: string;
  description: string;
  cover_media_url: string | null;
  start_at: string;
  end_at: string;
  status: EventStatus;
  allowed_species: string[];
  allowed_owner_genders: UserGender[];
  capacity: number;
  waitlist_enabled: boolean;
  confirmed_count: number;
  waitlist_count: number;
  group_conversation_id: string | null;
  created_at: string;
}

export interface EventAttendance {
  event_id: string;
  user_id: string;
  status: AttendanceStatus;
  joined_conversation_at: string | null;
  left_conversation_at: string | null;
}

export interface EventRequest {
  id: string;
  creator_user_id: string;
  draft_event_payload: Record<string, unknown>;
  status: EventStatus;
  reviewer_admin_user_id: string | null;
  review_notes: string | null;
  submitted_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  provider: SubscriptionProvider;
  provider_product_id: string;
  status: SubscriptionStatus;
  started_at: string;
  expires_at: string;
  last_validated_at: string;
}

export interface NotificationPreference {
  user_id: string;
  new_match_enabled: boolean;
  direct_message_enabled: boolean;
  group_message_enabled: boolean;
  event_reminder_enabled: boolean;
  event_update_enabled: boolean;
  social_activity_enabled: boolean;
  system_notification_enabled: boolean;
}

export interface Report {
  id: string;
  reporter_user_id: string;
  target_type: ReportTargetType;
  target_id: string;
  reason_code: string;
  details: string | null;
  status: ReportStatus;
  reviewer_admin_user_id: string | null;
  resolution_notes: string | null;
  created_at: string;
}

export interface Block {
  blocker_user_id: string;
  blocked_user_id: string;
  created_at: string;
}

export interface AdminRoleAssignment {
  user_id: string;
  role: AdminRole;
  assigned_by: string;
  assigned_at: string;
}

export interface CreatorRoleAssignment {
  user_id: string;
  role: CreatorRole;
  assigned_by_admin_user_id: string;
  assigned_at: string;
  revoked_at: string | null;
}

export interface ProfileStats {
  total_posts: number;
  total_likes_received: number;
  total_comments_received: number;
  total_saves_received: number;
  follower_count: number;
  following_count: number;
}

export interface Media {
  id: string;
  entity_type: MediaEntityType;
  entity_id: string | null;
  content_type: string;
  file_name: string;
  url: string;
  created_at: string;
}

export interface UploadInstructions {
  upload_id: string;
  media_id: string;
  upload_url: string;
  headers: Record<string, string>;
}
