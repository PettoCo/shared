import type { UserGender, EnergyLevel, PetIntent } from "../enums";

export interface RegisterRequest {
  email: string;
  password: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: UserGender;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    phone_verified: boolean;
  };
  session: {
    access_token: string;
    refresh_token: string;
    expires_at: string;
  };
}

export interface LoginPasswordRequest {
  email: string;
  password: string;
}

export interface LoginPasswordResponse {
  user: {
    id: string;
    email: string;
    phone_verified: boolean;
  };
  session: {
    access_token: string;
    refresh_token: string;
    expires_at: string;
  };
}

export interface OtpRequestRequest {
  phone_number: string;
}

export interface OtpVerifyRequest {
  phone_number: string;
  otp_code: string;
}

export interface OtpVerifyResponse {
  user: {
    id: string;
    email: string;
    phone_verified: boolean;
  };
  session: {
    access_token: string;
    refresh_token: string;
    expires_at: string;
  };
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface RefreshResponse {
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export interface MeResponse {
  user: {
    id: string;
    email: string;
    phone_number: string;
    phone_verified: boolean;
    gender: UserGender;
    date_of_birth: string;
    status: string;
  };
}

export interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  gender?: UserGender;
  profile_photo_media_id?: string;
  city_label?: string;
  bio?: string;
}

export interface ProfileResponse {
  user_id: string;
  first_name: string;
  last_name: string;
  age: number;
  profile_photo_url: string;
  city_label: string | null;
  bio: string | null;
}

export interface CreatePetRequest {
  name: string;
  species_taxonomy_id: string;
  breed_taxonomy_id: string;
  gender: "female" | "male";
  age_years: number;
  energy_level: EnergyLevel;
  compatibility_tags: string[];
  favorite_activities: string[];
  intent: PetIntent;
}

export interface UpdatePetRequest {
  name?: string;
  breed_taxonomy_id?: string;
  gender?: "female" | "male";
  age_years?: number;
  energy_level?: EnergyLevel;
  compatibility_tags?: string[];
  favorite_activities?: string[];
  intent?: PetIntent;
  is_active_for_matching?: boolean;
}

export interface PetResponse {
  id: string;
  owner_user_id: string;
  name: string;
  species_taxonomy_id: string;
  breed_taxonomy_id: string;
  species_label: string;
  breed_label: string;
  gender: "female" | "male";
  age_years: number;
  energy_level: EnergyLevel;
  compatibility_tags: string[];
  favorite_activities: string[];
  intent: PetIntent;
  is_active_for_matching: boolean;
  is_match_eligible: boolean;
  photos: {
    id: string;
    url: string;
    is_primary: boolean;
    sort_order: number;
  }[];
}

export interface PetsListResponse {
  pets: PetResponse[];
}

export interface DiscoveryQueryRequest {
  active_pet_id: string;
  distance_km: number;
  breed_ids?: string[];
  age_min?: number;
  age_max?: number;
  energy_levels?: EnergyLevel[];
  activity_tags?: string[];
  compatibility_tags?: string[];
}

export interface DiscoveryCandidate {
  pet: {
    id: string;
    name: string;
    age_years: number;
    species_label: string;
    breed_label: string;
    gender: "female" | "male";
    energy_level: EnergyLevel;
    compatibility_tags: string[];
    favorite_activities: string[];
    primary_photo_url: string;
  };
  owner: {
    id: string;
    first_name: string;
    gender: UserGender;
  };
  distance_km: number;
  match_screen_color: string;
}

export interface DiscoveryQueryResponse {
  candidates: DiscoveryCandidate[];
  has_more: boolean;
}

export interface SwipeRequest {
  source_pet_id: string;
  target_pet_id: string;
  direction: "left" | "right";
}

export interface SwipeResponse {
  swipe_recorded: boolean;
  match_created: boolean;
  match?: {
    id: string;
    conversation_id: string;
  };
}

export interface MatchesListResponse {
  matches: {
    id: string;
    matched_user: {
      id: string;
      first_name: string;
      profile_photo_url: string;
    };
    matched_pet: {
      id: string;
      name: string;
      primary_photo_url: string;
    };
    conversation_id: string;
    matched_at: string;
  }[];
}

export interface ConversationsListResponse {
  conversations: {
    id: string;
    type: "direct" | "group";
    state: "active" | "archived";
    title: string | null;
    last_message: {
      id: string;
      type: "text" | "photo";
      body_text: string | null;
      preview: string;
      created_at: string;
    } | null;
    unread_count: number;
    participants: {
      id: string;
      first_name: string;
      profile_photo_url: string;
    }[];
  }[];
}

export interface MessagesListResponse {
  messages: {
    id: string;
    sender_user_id: string;
    type: "text" | "photo";
    body_text: string | null;
    media_url: string | null;
    created_at: string;
    is_mine: boolean;
  }[];
  has_more: boolean;
}

export interface SendMessageRequest {
  type: "text" | "photo";
  body_text?: string;
  media_id?: string;
}

export interface SendMessageResponse {
  message: {
    id: string;
    conversation_id: string;
    sender_user_id: string;
    type: "text" | "photo";
    body_text: string | null;
    media_url: string | null;
    created_at: string;
  };
}

export interface FeedListResponse {
  posts: {
    id: string;
    author: {
      id: string;
      first_name: string;
      last_name: string;
      profile_photo_url: string;
    };
    body_text: string | null;
    media: {
      id: string;
      url: string;
      media_type: "image" | "video";
    }[];
    like_count: number;
    comment_count: number;
    save_count: number;
    is_liked: boolean;
    is_saved: boolean;
    created_at: string;
  }[];
  has_more: boolean;
}

export interface CreatePostRequest {
  body_text?: string;
  media?: {
    media_id: string;
    media_type: "image" | "video";
  }[];
}

export interface CreatePostResponse {
  post: {
    id: string;
    author_user_id: string;
    body_text: string | null;
    like_count: number;
    comment_count: number;
    save_count: number;
    created_at: string;
  };
}

export interface EventsListResponse {
  events: {
    id: string;
    title: string;
    description: string;
    cover_media_url: string | null;
    venue: {
      id: string;
      name: string;
      address_label: string;
    } | null;
    start_at: string;
    end_at: string;
    allowed_species: string[];
    capacity: number;
    confirmed_count: number;
    waitlist_count: number;
    distance_km: number;
    my_attendance_status: "confirmed" | "waitlisted" | null;
  }[];
  has_more: boolean;
}

export interface RsvpResponse {
  event_id: string;
  attendance_status: "confirmed" | "waitlisted";
  waitlist_position?: number;
}

export interface MediaUploadRequest {
  entity_type: string;
  content_type: string;
  file_name: string;
}

export interface MediaUploadResponse {
  upload_id: string;
  media_id: string;
  upload_url: string;
  headers: Record<string, string>;
}

export interface MediaUploadCompleteRequest {
  upload_id: string;
  media_id: string;
}

export interface SubscriptionResponse {
  subscription: {
    id: string;
    status: "active" | "expired" | "cancelled" | "grace_period";
    provider: "apple" | "google";
    expires_at: string;
  } | null;
  is_premium: boolean;
}

export interface ReportRequest {
  target_type: "user" | "pet" | "post" | "comment" | "message" | "event";
  target_id: string;
  reason_code: string;
  details?: string;
}

export interface ReportResponse {
  report: {
    id: string;
    status: "open" | "in_review" | "resolved" | "dismissed";
  };
}

export interface PrivacySettingsResponse {
  profile_visibility: "public" | "matches_only" | "private";
  pet_detail_visibility: "public" | "matches_only";
  feed_activity_visibility: boolean;
  location_visibility: "full" | "city_only" | "hidden";
}

export interface UpdatePrivacyRequest {
  profile_visibility?: "public" | "matches_only" | "private";
  pet_detail_visibility?: "public" | "matches_only";
  feed_activity_visibility?: boolean;
  location_visibility?: "full" | "city_only" | "hidden";
}

export interface NotificationPreferencesResponse {
  new_match_enabled: boolean;
  direct_message_enabled: boolean;
  group_message_enabled: boolean;
  event_reminder_enabled: boolean;
  event_update_enabled: boolean;
  social_activity_enabled: boolean;
  system_notification_enabled: boolean;
}

export interface UpdateNotificationPreferencesRequest {
  new_match_enabled?: boolean;
  direct_message_enabled?: boolean;
  group_message_enabled?: boolean;
  event_reminder_enabled?: boolean;
  event_update_enabled?: boolean;
  social_activity_enabled?: boolean;
  system_notification_enabled?: boolean;
}
