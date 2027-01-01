export type Language = 'en' | 'gu';

export type EventTheme =
  | 'mandap'
  | 'mameru'
  | 'dandiya'
  | 'baraat'
  | 'wedding'
  | 'feast';

export interface WeddingSettings {
  id?: string;
  project_name_en: string;
  project_name_gu: string;
  groom_name_en: string;
  groom_name_gu: string;
  bride_name_en: string;
  bride_name_gu: string;
  main_date_iso: string; // e.g. '2027-01-28T10:30:00+05:30'
  display_date_en: string;
  display_date_gu: string;
  hindu_tithi_en: string;
  hindu_tithi_gu: string;
  invitation_heading_gu: string;
  invitation_heading_en: string;
  invitation_salutation_gu: string;
  invitation_salutation_en: string;
  invitation_body_gu: string;
  invitation_body_en: string;
  kalarav_verse_gu: string;
  kalarav_verse_en: string;
  kalarav_author_gu: string;
  kalarav_author_en: string;
  khushi_verse_gu: string;
  khushi_verse_en: string;
  khushi_author_gu: string;
  khushi_author_en: string;
  host_address_gu: string;
  host_address_en: string;
  firms: Array<{
    name_gu: string;
    name_en: string;
    location_gu: string;
    location_en: string;
  }>;
}

export interface CoupleProfile {
  id: string;
  role: 'groom' | 'bride';
  name_en: string;
  name_gu: string;
  title_en: string;
  title_gu: string;
  parents_en: string;
  parents_gu: string;
  hometown_en: string;
  hometown_gu: string;
  bio_en: string;
  bio_gu: string;
  image_url: string;
}

export interface WeddingEvent {
  id: string;
  sort_order: number;
  title_gu: string;
  title_en: string;
  date_display_gu: string;
  date_display_en: string;
  day_gu: string;
  day_en: string;
  time_gu: string;
  time_en: string;
  tithi_gu?: string;
  tithi_en?: string;
  venue_gu: string;
  venue_en: string;
  description_gu: string;
  description_en: string;
  theme: EventTheme;
  calendar_start_iso: string;
  calendar_end_iso: string;
}

export interface VenueInfo {
  id: string;
  name_gu: string;
  name_en: string;
  address_gu: string;
  address_en: string;
  city_gu: string;
  city_en: string;
  area_gu: string;
  area_en: string;
  description_gu: string;
  description_en: string;
  maps_query: string;
  latitude: number;
  longitude: number;
  is_confirmed: boolean;
}

export type FamilyGroupKey =
  | 'groom_parents'
  | 'bride_parents'
  | 'snehadhin_elders'
  | 'snehadhin_members'
  | 'jamai_paksh'
  | 'fui_paksh'
  | 'mosal_paksh'
  | 'darshanabhilashi'
  | 'avsar_angnu';

export interface FamilyMember {
  id: string;
  group_key: FamilyGroupKey;
  name_gu: string;
  name_en: string;
  relation_gu?: string;
  relation_en?: string;
  spouse_gu?: string;
  spouse_en?: string;
  sort_order: number;
}

export interface GalleryImage {
  id: string;
  title_en: string;
  title_gu: string;
  category: 'couple' | 'bride' | 'groom' | 'memories';
  image_url: string;
  caption_en: string;
  caption_gu: string;
  sort_order: number;
}

export interface GuestRsvp {
  id: string;
  full_name: string;
  mobile?: string;
  attending: boolean;
  guest_count: number;
  message?: string;
  created_at: string;
}

export interface GuestWish {
  id: string;
  guest_name: string;
  message: string;
  approved: boolean;
  created_at: string;
}
