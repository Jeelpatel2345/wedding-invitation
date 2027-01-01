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
  GuestWish,
  VenueInfo,
  WeddingEvent,
  WeddingSettings,
} from '../types/wedding';

const LOCAL_WISHES_KEY = 'shubh_vivah_wishes_v2';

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
  const [settings, setSettings] = useState<WeddingSettings>(DEFAULT_WEDDING_SETTINGS);
  const [couple, setCouple] = useState<CoupleProfile[]>(DEFAULT_COUPLE_PROFILES);
  const [events, setEvents] = useState<WeddingEvent[]>(DEFAULT_EVENTS);
  const [venue, setVenue] = useState<VenueInfo>(DEFAULT_VENUE);
  const [family, setFamily] = useState<FamilyMember[]>(DEFAULT_FAMILY_MEMBERS);
  const [gallery, setGallery] = useState<GalleryImage[]>(DEFAULT_GALLERY_IMAGES);
  const [wishes, setWishes] = useState<GuestWish[]>(() =>
    readJson<GuestWish[]>(LOCAL_WISHES_KEY, [])
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const refreshPublicData = useCallback(async () => {
    if (!supabase) {
      setWishes(readJson<GuestWish[]>(LOCAL_WISHES_KEY, []));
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

  const submitWish = useCallback(async (payload: { guest_name: string; message: string }) => {
    if (supabase) {
      const { error } = await supabase
        .from('guest_wishes')
        .insert([{ ...payload, approved: false }]);
      if (error) throw error;
    }
    const next: GuestWish = {
      id: `wish-${Date.now()}`,
      guest_name: payload.guest_name,
      message: payload.message,
      approved: true,
      created_at: new Date().toISOString(),
    };
    const updated = [next, ...readJson<GuestWish[]>(LOCAL_WISHES_KEY, [])];
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(updated));
    setWishes(updated);
  }, []);

  return {
    settings,
    couple,
    events,
    venue,
    family,
    gallery,
    wishes,
    loading,
    submitWish,
  };
}
