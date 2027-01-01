import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Heart,
  Image as ImageIcon,
  LogOut,
  MapPin,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAMILY_GROUPS } from '../data/family';
import { useWeddingData } from '../hooks/useWeddingData';
import { isSupabaseConfigured, supabase } from '../services/supabase';
import {
  EventTheme,
  FamilyGroupKey,
  FamilyMember,
  GuestWish,
  WeddingEvent,
} from '../types/wedding';

type AdminTab = 'wishes' | 'events' | 'venue' | 'family' | 'gallery' | 'settings';

export const Admin: React.FC = () => {
  const {
    settings,
    setSettings,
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
    saveLocalOverride,
  } = useWeddingData();

  const [tab, setTab] = useState<AdminTab>('wishes');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAdminSignedIn, setIsAdminSignedIn] = useState(!isSupabaseConfigured);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [newEventTitleGu, setNewEventTitleGu] = useState('');
  const [newEventTitleEn, setNewEventTitleEn] = useState('');
  const [newEventDateEn, setNewEventDateEn] = useState('');
  const [newEventTimeEn, setNewEventTimeEn] = useState('');

  const [newMemberGroup, setNewMemberGroup] = useState<FamilyGroupKey>('snehadhin_members');
  const [newMemberGu, setNewMemberGu] = useState('');
  const [newMemberEn, setNewMemberEn] = useState('');

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const loadAdminData = useCallback(async () => {
    if (!supabase) return;
    const wishesRes = await supabase
      .from('guest_wishes')
      .select('*')
      .order('created_at', { ascending: false });
    if (wishesRes.data) setWishes(wishesRes.data as GuestWish[]);
  }, [setWishes]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setIsAdminSignedIn(true);
        loadAdminData();
      }
    });
  }, [loadAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!supabase) {
      setIsAdminSignedIn(true);
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword,
    });
    if (error) {
      setAuthError(error.message);
      return;
    }
    setIsAdminSignedIn(true);
    loadAdminData();
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAdminSignedIn(false);
  };

  const handleToggleWishApproval = async (wish: GuestWish, approved: boolean) => {
    if (supabase) {
      await supabase.from('guest_wishes').update({ approved }).eq('id', wish.id);
    }
    const next = wishes.map((w) => (w.id === wish.id ? { ...w, approved } : w));
    setWishes(next);
    if (!supabase) localStorage.setItem('shubh_vivah_wishes_v1', JSON.stringify(next));
    notify(approved ? 'Wish approved for public blessing wall.' : 'Wish hidden from public wall.');
  };

  const handleDeleteWish = async (id: string) => {
    if (supabase) {
      await supabase.from('guest_wishes').delete().eq('id', id);
    }
    const next = wishes.filter((w) => w.id !== id);
    setWishes(next);
    if (!supabase) localStorage.setItem('shubh_vivah_wishes_v1', JSON.stringify(next));
    notify('Wish removed.');
  };

  const handleSaveVenue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabase) {
      await supabase.from('venues').upsert(venue);
    } else {
      saveLocalOverride('venue', venue);
    }
    notify('Venue details updated.');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabase) {
      await supabase.from('wedding_settings').upsert(settings);
    } else {
      saveLocalOverride('settings', settings);
    }
    notify('Wedding settings updated.');
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitleEn.trim() || !newEventTitleGu.trim()) return;
    const item: WeddingEvent = {
      id: `evt-${Date.now()}`,
      sort_order: events.length + 1,
      title_gu: newEventTitleGu.trim(),
      title_en: newEventTitleEn.trim(),
      date_display_gu: newEventDateEn.trim() || 'તા. ૨૮/૦૧/૨૦૨૭',
      date_display_en: newEventDateEn.trim() || '28 January 2027',
      day_gu: 'ગુરુવાર',
      day_en: 'Thursday',
      time_gu: newEventTimeEn.trim() || 'સવારે',
      time_en: newEventTimeEn.trim() || 'Morning',
      venue_gu: venue.name_gu,
      venue_en: venue.name_en,
      description_gu: newEventTitleGu.trim(),
      description_en: newEventTitleEn.trim(),
      theme: 'wedding' as EventTheme,
      calendar_start_iso: '20270128T100000',
      calendar_end_iso: '20270128T120000',
    };
    const next = [...events, item];
    if (supabase) await supabase.from('wedding_events').insert(item);
    else saveLocalOverride('events', next);
    setEvents(next);
    setNewEventTitleEn('');
    setNewEventTitleGu('');
    setNewEventDateEn('');
    setNewEventTimeEn('');
    notify('Event added.');
  };

  const handleDeleteEvent = async (id: string) => {
    const next = events.filter((ev) => ev.id !== id);
    if (supabase) await supabase.from('wedding_events').delete().eq('id', id);
    else saveLocalOverride('events', next);
    setEvents(next);
    notify('Event removed.');
  };

  const handleAddFamilyMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberGu.trim() || !newMemberEn.trim()) return;
    const member: FamilyMember = {
      id: `fam-${Date.now()}`,
      group_key: newMemberGroup,
      name_gu: newMemberGu.trim(),
      name_en: newMemberEn.trim(),
      sort_order: family.length + 1,
    };
    const next = [...family, member];
    if (supabase) await supabase.from('family_members').insert(member);
    else saveLocalOverride('family', next);
    setFamily(next);
    setNewMemberGu('');
    setNewMemberEn('');
    notify('Family member added.');
  };

  const handleDeleteFamilyMember = async (id: string) => {
    const next = family.filter((f) => f.id !== id);
    if (supabase) await supabase.from('family_members').delete().eq('id', id);
    else saveLocalOverride('family', next);
    setFamily(next);
    notify('Family member removed.');
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (supabase) {
      const path = `uploads/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from('wedding-gallery').upload(path, file);
      if (error) {
        notify(`Upload error: ${error.message}`);
        return;
      }
      const { data: pub } = supabase.storage.from('wedding-gallery').getPublicUrl(path);
      const item = {
        id: `photo-${Date.now()}`,
        title_en: file.name.replace(/\.[^/.]+$/, ''),
        title_gu: file.name.replace(/\.[^/.]+$/, ''),
        category: 'memories' as const,
        image_url: pub.publicUrl,
        caption_en: 'Uploaded couple memory',
        caption_gu: 'અપલોડ કરેલી છબી',
        sort_order: gallery.length + 1,
      };
      await supabase.from('gallery_images').insert(item);
      setGallery([...gallery, item]);
      notify('Photo uploaded to Supabase Storage.');
    } else {
      notify('Configure Supabase credentials in .env to enable cloud Storage uploads.');
    }
  };

  if (!isAdminSignedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-gold/50 bg-ivory-light p-8 shadow-lg">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-ivory">
              <ShieldCheck className="h-6 w-6 text-gold-light" />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-maroon">
              Family Admin Dashboard
            </h1>
            <p className="mt-1 text-xs text-brown/75">
              Sign in with your authorized Supabase Admin account
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-maroon">Email</label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-maroon">Password</label>
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </div>
            {authError && <p className="text-xs text-red-700">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-maroon py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-maroon-dark"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs font-medium text-maroon underline underline-offset-4">
              Return to Invitation
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: Array<{
    key: AdminTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'wishes', label: 'Guest Wishes', Icon: Heart },
    { key: 'events', label: 'Ceremonies', Icon: Calendar },
    { key: 'venue', label: 'Venue & Maps', Icon: MapPin },
    { key: 'family', label: 'Family Roster', Icon: Users },
    { key: 'gallery', label: 'Gallery', Icon: ImageIcon },
    { key: 'settings', label: 'Settings', Icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-ivory text-brown">
      <header className="border-b border-gold/40 bg-ivory-light px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-3 py-1.5 text-xs font-medium text-maroon hover:bg-champagne/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Invitation</span>
            </Link>
            <div>
              <h1 className="font-serif text-xl font-semibold text-maroon sm:text-2xl">
                Shubh Vivah — Admin Dashboard
              </h1>
              <p className="text-xs text-brown/70">
                {isSupabaseConfigured
                  ? 'Connected to Supabase PostgreSQL'
                  : 'Local Browser Mode (Configure .env for Supabase sync)'}
              </p>
            </div>
          </div>

          {isSupabaseConfigured && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-3.5 py-1.5 text-xs font-medium text-maroon hover:bg-champagne/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
        {statusMessage && (
          <div className="mb-4 rounded-xl border border-sage/40 bg-sage/10 px-4 py-2.5 text-xs font-medium text-sage">
            {statusMessage}
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          {navItems.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === key
                  ? 'bg-maroon text-ivory shadow-sm'
                  : 'border border-gold/50 bg-ivory-light text-brown hover:border-maroon'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Guest Wishes Moderation */}
        {tab === 'wishes' && (
          <div className="space-y-3">
            {wishes.length === 0 ? (
              <div className="rounded-2xl border border-gold/40 bg-ivory-light p-8 text-center text-xs text-brown/70">
                No guest wishes received yet.
              </div>
            ) : (
              wishes.map((w) => (
                <div
                  key={w.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/40 bg-ivory-light p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-maroon">{w.guest_name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          w.approved ? 'bg-sage/15 text-sage' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {w.approved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-brown/85">{w.message}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!w.approved ? (
                      <button
                        type="button"
                        onClick={() => handleToggleWishApproval(w, true)}
                        className="inline-flex items-center gap-1 rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Approve</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggleWishApproval(w, false)}
                        className="inline-flex items-center gap-1 rounded-full border border-gold px-3 py-1.5 text-xs font-medium text-brown"
                      >
                        <X className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeleteWish(w.id)}
                      aria-label="Delete wish"
                      className="rounded-full border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Ceremonies */}
        {tab === 'events' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddEvent}
              className="grid gap-3 rounded-2xl border border-gold/40 bg-ivory-light p-5 sm:grid-cols-5"
            >
              <input
                type="text"
                placeholder="Gujarati Title"
                value={newEventTitleGu}
                onChange={(e) => setNewEventTitleGu(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
                required
              />
              <input
                type="text"
                placeholder="English Title"
                value={newEventTitleEn}
                onChange={(e) => setNewEventTitleEn(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
                required
              />
              <input
                type="text"
                placeholder="Date (e.g. 28 January 2027)"
                value={newEventDateEn}
                onChange={(e) => setNewEventDateEn(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Time (e.g. 10:30 AM)"
                value={newEventTimeEn}
                onChange={(e) => setNewEventTimeEn(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-maroon px-4 py-2 text-xs font-semibold text-ivory"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Event</span>
              </button>
            </form>

            <div className="space-y-3">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-ivory-light p-4"
                >
                  <div>
                    <p className="font-semibold text-maroon">
                      {ev.title_gu} — {ev.title_en}
                    </p>
                    <p className="text-xs text-brown/75">
                      {ev.date_display_en} • {ev.time_en} • {ev.venue_en}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(ev.id)}
                    aria-label="Delete event"
                    className="rounded-full border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Venue */}
        {tab === 'venue' && (
          <form
            onSubmit={handleSaveVenue}
            className="space-y-4 rounded-2xl border border-gold/40 bg-ivory-light p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Venue Name (Gujarati)
                </label>
                <input
                  type="text"
                  value={venue.name_gu}
                  onChange={(e) => setVenue({ ...venue, name_gu: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Venue Name (English)
                </label>
                <input
                  type="text"
                  value={venue.name_en}
                  onChange={(e) => setVenue({ ...venue, name_en: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Full Address (Gujarati)
                </label>
                <input
                  type="text"
                  value={venue.address_gu}
                  onChange={(e) => setVenue({ ...venue, address_gu: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Full Address (English)
                </label>
                <input
                  type="text"
                  value={venue.address_en}
                  onChange={(e) => setVenue({ ...venue, address_en: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Google Maps Query
                </label>
                <input
                  type="text"
                  value={venue.maps_query}
                  onChange={(e) => setVenue({ ...venue, maps_query: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-2 pt-5">
                <input
                  id="venue-confirmed"
                  type="checkbox"
                  checked={venue.is_confirmed}
                  onChange={(e) => setVenue({ ...venue, is_confirmed: e.target.checked })}
                />
                <label htmlFor="venue-confirmed" className="text-xs font-medium text-brown">
                  Mark Venue as Officially Confirmed
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
            >
              Save Venue Details
            </button>
          </form>
        )}

        {/* Tab 4: Family Roster */}
        {tab === 'family' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddFamilyMember}
              className="grid gap-3 rounded-2xl border border-gold/40 bg-ivory-light p-5 sm:grid-cols-4"
            >
              <select
                value={newMemberGroup}
                onChange={(e) => setNewMemberGroup(e.target.value as FamilyGroupKey)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
              >
                {FAMILY_GROUPS.map((g) => (
                  <option key={g.key} value={g.key}>
                    {g.title_en}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Gujarati Name"
                value={newMemberGu}
                onChange={(e) => setNewMemberGu(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
                required
              />
              <input
                type="text"
                placeholder="English Name"
                value={newMemberEn}
                onChange={(e) => setNewMemberEn(e.target.value)}
                className="rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-xs"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-maroon px-4 py-2 text-xs font-semibold text-ivory"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Member</span>
              </button>
            </form>

            <div className="grid gap-3 sm:grid-cols-2">
              {family.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-gold/40 bg-ivory-light px-4 py-3"
                >
                  <div>
                    <p className="gu-text text-sm font-medium text-maroon">{m.name_gu}</p>
                    <p className="text-xs text-brown/75">
                      {m.name_en} ({m.group_key})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFamilyMember(m.id)}
                    aria-label="Delete member"
                    className="rounded-full border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Gallery */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-gold/40 bg-ivory-light p-6">
              <label className="mb-2 block text-xs font-semibold text-maroon">
                Upload Photograph (Supabase Storage)
              </label>
              <input type="file" accept="image/*" onChange={handleGalleryUpload} className="text-xs" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="overflow-hidden rounded-2xl border border-gold/40 bg-ivory-light p-2"
                >
                  <img
                    src={g.image_url}
                    alt={g.title_en}
                    className="aspect-[3/4] w-full rounded-xl object-cover"
                  />
                  <p className="mt-2 px-1 text-xs font-semibold text-maroon">{g.title_en}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: Settings */}
        {tab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="space-y-4 rounded-2xl border border-gold/40 bg-ivory-light p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Countdown Target ISO Date
                </label>
                <input
                  type="text"
                  value={settings.main_date_iso}
                  onChange={(e) => setSettings({ ...settings, main_date_iso: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-maroon">
                  Host Residence (Gujarati)
                </label>
                <input
                  type="text"
                  value={settings.host_address_gu}
                  onChange={(e) => setSettings({ ...settings, host_address_gu: e.target.value })}
                  className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-maroon">
                Invitation Message (Gujarati)
              </label>
              <textarea
                rows={4}
                value={settings.invitation_body_gu}
                onChange={(e) => setSettings({ ...settings, invitation_body_gu: e.target.value })}
                className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-maroon">
                Invitation Message (English)
              </label>
              <textarea
                rows={4}
                value={settings.invitation_body_en}
                onChange={(e) => setSettings({ ...settings, invitation_body_en: e.target.value })}
                className="w-full rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
