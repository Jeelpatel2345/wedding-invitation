import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_EVENTS } from '../data/events';
import { DEFAULT_FAMILY_MEMBERS } from '../data/family';
import {
  DEFAULT_COUPLE_PROFILES,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_VENUE,
  DEFAULT_WEDDING_SETTINGS,
} from '../data/wedding';
import { isSupabaseConfigured, supabase } from '../services/supabase';
import {
  CoupleProfile,
  FamilyMember,
  GalleryImage,
  GuestRsvp,
  GuestWish,
  VenueInfo,
  WeddingEvent,
  WeddingSettings,
} from '../types/wedding';

const LOCAL_WISHES_KEY = 'shubh_vivah_wishes_v1';
const LOCAL_RSVPS_KEY = 'shubh_vivah_rsvps_v1';
const LOCAL_OVERRIDES_KEY = 'shubh_vivah_overrides_v1';

interface LocalOverrides {
  settings?: WeddingSettings;
  couple?: CoupleProfile[];
  events?: WeddingEvent[];
  venue?: VenueInfo;
  family?: FamilyMember[];
  gallery?: GalleryImage[];
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useWeddingData() {
  const overrides = readJson<LocalOverrides>(LOCAL_OVERRIDES_KEY, {});
  const [settings, setSettings] = useState<WeddingSettings>(
    overrides.settings ?? DEFAULT_WEDDING_SETTINGS
  );
  const [couple, setCouple] = useState<CoupleProfile[]>(
    overrides.couple ?? DEFAULT_COUPLE_PROFILES
  );
  const [events, setEvents] = useState<WeddingEvent[]>(overrides.events ?? DEFAULT_EVENTS);
  const [venue, setVenue] = useState<VenueInfo>(overrides.venue ?? DEFAULT_VENUE);
  const [family, setFamily] = useState<FamilyMember[]>(
    overrides.family ?? DEFAULT_FAMILY_MEMBERS
  );
  const [gallery, setGallery] = useState<GalleryImage[]>(
    overrides.gallery ?? DEFAULT_GALLERY_IMAGES
  );
  const [wishes, setWishes] = useState<GuestWish[]>(() =>
    readJson<GuestWish[]>(LOCAL_WISHES_KEY, [])
  );
  const [rsvps, setRsvps] = useState<GuestRsvp[]>(() =>
    readJson<GuestRsvp[]>(LOCAL_RSVPS_KEY, [])
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const refreshPublicData = useCallback(async () => {
    if (!supabase) {
      setWishes(readJson<GuestWish[]>(LOCAL_WISHES_KEY, []));
      setRsvps(readJson<GuestRsvp[]>(LOCAL_RSVPS_KEY, []));
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [
        settingsRes,
        coupleRes,
        eventsRes,
        venueRes,
        familyRes,
        galleryRes,
        wishesRes,
      ] = await Promise.all([
        supabase.from('wedding_settings').select('*').limit(1).maybeSingle(),
        supabase.from('couple_details').select('*').order('role', { ascending: false }),
        supabase.from('wedding_events').select('*').order('sort_order', { ascending: true }),
        supabase.from('venues').select('*').limit(1).maybeSingle(),
        supabase.from('family_members').select('*').order('sort_order', { ascending: true }),
        supabase.from('gallery_images').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('guest_wishes')
          .select('*')
          .eq('approved', true)
          .order('created_at', { ascending: false }),
      ]);

      if (settingsRes.data) setSettings((prev) => ({ ...prev, ...settingsRes.data }));
      if (coupleRes.data && coupleRes.data.length > 0) setCouple(coupleRes.data as CoupleProfile[]);
      if (eventsRes.data && eventsRes.data.length > 0) setEvents(eventsRes.data as WeddingEvent[]);
      if (venueRes.data) setVenue((prev) => ({ ...prev, ...venueRes.data }));
      if (familyRes.data && familyRes.data.length > 0) setFamily(familyRes.data as FamilyMember[]);
      if (galleryRes.data && galleryRes.data.length > 0) setGallery(galleryRes.data as GalleryImage[]);
      if (wishesRes.data) setWishes(wishesRes.data as GuestWish[]);
    } catch {
      // Fall back gracefully to verified static defaults
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  const submitRsvp = useCallback(
    async (payload: Omit<GuestRsvp, 'id' | 'created_at'>) => {
      if (supabase) {
        const { error } = await supabase.from('guest_rsvps').insert([payload]);
        if (error) throw error;
        return;
      }
      const next: GuestRsvp = {
        ...payload,
        id: `rsvp-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      const updated = [next, ...readJson<GuestRsvp[]>(LOCAL_RSVPS_KEY, [])];
      localStorage.setItem(LOCAL_RSVPS_KEY, JSON.stringify(updated));
      setRsvps(updated);
    },
    []
  );

  const submitWish = useCallback(
    async (payload: { guest_name: string; message: string }) => {
      if (supabase) {
        const { error } = await supabase
          .from('guest_wishes')
          .insert([{ ...payload, approved: false }]);
        if (error) throw error;
        return;
      }
      const next: GuestWish = {
        id: `wish-${Date.now()}`,
        guest_name: payload.guest_name,
        message: payload.message,
        approved: false,
        created_at: new Date().toISOString(),
      };
      const updated = [next, ...readJson<GuestWish[]>(LOCAL_WISHES_KEY, [])];
      localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(updated));
      setWishes(updated);
    },
    []
  );

  const saveLocalOverride = useCallback(<K extends keyof LocalOverrides>(key: K, value: LocalOverrides[K]) => {
    const current = readJson<LocalOverrides>(LOCAL_OVERRIDES_KEY, {});
    current[key] = value;
    localStorage.setItem(LOCAL_OVERRIDES_KEY, JSON.stringify(current));
  }, []);

  return {
    settings,
    setSettings,
    couple,
    setCouple,
    events,
    setEvents,
    venue,
    setVenue,
    family,
    setFamily,
    gallery,
    setGallery,
    wishes,
    setWishes,
    rsvps,
    setRsvps,
    loading,
    refreshPublicData,
    submitRsvp,
    submitWish,
    saveLocalOverride,
  };
}
