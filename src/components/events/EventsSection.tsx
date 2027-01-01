import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { buildDirectionsUrl, buildGoogleCalendarUrl } from '../../services/maps';
import { EventTheme, Language, VenueInfo, WeddingEvent } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface EventsSectionProps {
  lang: Language;
  events: WeddingEvent[];
  venue: VenueInfo;
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allDays: string;
    day1Tab: string;
    day2Tab: string;
    day1Banner: string;
    day2Banner: string;
    addToCalendar: string;
    getDirections: string;
    venueTbdNote: string;
  };
}

// Bespoke animated ceremony illustrations for each Gujarati function
const CeremonyArtwork: React.FC<{ theme: EventTheme }> = ({ theme }) => {
  switch (theme) {
    case 'mandap':
      return (
        <motion.svg
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-amber-700"
          aria-hidden="true"
        >
          <path d="M10 20 L32 8 L54 20" fill="none" stroke="#C6A15B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 20 L16 52 M48 20 L48 52" stroke="#743B36" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 22 Q32 32 48 22" fill="none" stroke="#E39D34" strokeWidth="2" />
          <circle cx="32" cy="27" r="4" fill="#E39D34" />
          <path d="M26 42 L38 42 L36 52 L28 52 Z" fill="#C6A15B" fillOpacity="0.45" stroke="#743B36" strokeWidth="1.6" />
          <path d="M32 33 C29 37, 29 40, 32 42 C35 40, 35 37, 32 33 Z" fill="#D97706" />
        </motion.svg>
      );
    case 'mameru':
      return (
        <motion.svg
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-sage"
          aria-hidden="true"
        >
          <ellipse cx="32" cy="46" rx="22" ry="7" fill="#C6A15B" fillOpacity="0.3" stroke="#C6A15B" strokeWidth="2" />
          <rect x="20" y="25" width="24" height="17" rx="3" fill="#52634C" fillOpacity="0.18" stroke="#52634C" strokeWidth="2" />
          <path d="M32 25 L32 42 M20 33 L44 33" stroke="#C6A15B" strokeWidth="2" />
          <path d="M32 25 C27 19, 23 22, 27 25 M32 25 C37 19, 41 22, 37 25" fill="none" stroke="#743B36" strokeWidth="2" />
        </motion.svg>
      );
    case 'dandiya':
      return (
        <motion.svg
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-rose-700"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="22" fill="none" stroke="#C6A15B" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="16" y1="48" x2="46" y2="16" stroke="#743B36" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="48" x2="18" y2="16" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="46" cy="16" r="3" fill="#E39D34" />
          <circle cx="18" cy="16" r="3" fill="#E39D34" />
          <circle cx="32" cy="32" r="3.5" fill="#C6A15B" />
        </motion.svg>
      );
    case 'baraat':
      return (
        <motion.svg
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-gold-dark"
          aria-hidden="true"
        >
          {/* Royal Umbrella / Chhatri */}
          <path d="M12 30 Q32 10 52 30 Z" fill="#743B36" fillOpacity="0.85" stroke="#C6A15B" strokeWidth="2" />
          <line x1="32" y1="12" x2="32" y2="52" stroke="#C6A15B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 30 L14 35 M23 28 L23 33 M32 28 L32 33 M41 28 L41 33 M50 30 L50 35" stroke="#E39D34" strokeWidth="1.8" />
          <circle cx="32" cy="11" r="2.5" fill="#C6A15B" />
        </motion.svg>
      );
    case 'wedding':
      return (
        <motion.svg
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-maroon"
          aria-hidden="true"
        >
          {/* Varmala Garlands & Sacred Flame */}
          <circle cx="25" cy="30" r="12" fill="none" stroke="#C6A15B" strokeWidth="2.6" />
          <circle cx="39" cy="30" r="12" fill="none" stroke="#743B36" strokeWidth="2.6" />
          <path d="M32 39 C28 45, 29 51, 32 53 C35 51, 36 45, 32 39 Z" fill="#E39D34" />
          <circle cx="32" cy="18" r="2.5" fill="#743B36" />
        </motion.svg>
      );
    case 'feast':
    default:
      return (
        <motion.svg
          animate={{ y: [0, -2, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          viewBox="0 0 64 64"
          className="h-12 w-12 text-emerald-800"
          aria-hidden="true"
        >
          <circle cx="32" cy="34" r="20" fill="#C6A15B" fillOpacity="0.18" stroke="#C6A15B" strokeWidth="2.2" />
          <circle cx="32" cy="34" r="13" fill="none" stroke="#52634C" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="25" cy="30" r="3.2" fill="#743B36" fillOpacity="0.65" />
          <circle cx="39" cy="30" r="3.2" fill="#E39D34" fillOpacity="0.8" />
          <circle cx="32" cy="40" r="3.8" fill="#52634C" fillOpacity="0.7" />
        </motion.svg>
      );
  }
};

const THEME_CONFIG: Record<
  EventTheme,
  {
    cardStyle: string;
    badgeStyle: string;
    glowStyle: string;
    isFeatured?: boolean;
  }
> = {
  mandap: {
    cardStyle: 'border-amber-300/80 bg-gradient-to-br from-ivory-light via-amber-50/45 to-ivory',
    badgeStyle: 'bg-amber-100/80 text-amber-900 border-amber-300',
    glowStyle: 'bg-amber-500/10',
  },
  mameru: {
    cardStyle: 'border-sage/45 bg-gradient-to-br from-ivory-light via-emerald-50/35 to-ivory',
    badgeStyle: 'bg-sage/15 text-sage border-sage/35',
    glowStyle: 'bg-sage/10',
  },
  dandiya: {
    cardStyle: 'border-rose-300/75 bg-gradient-to-br from-ivory-light via-rose-50/40 to-ivory',
    badgeStyle: 'bg-rose-100/80 text-rose-900 border-rose-300',
    glowStyle: 'bg-rose-500/10',
  },
  baraat: {
    cardStyle: 'border-gold/75 bg-gradient-to-br from-ivory-light via-champagne/45 to-ivory',
    badgeStyle: 'bg-champagne/75 text-brown border-gold/60',
    glowStyle: 'bg-gold/15',
  },
  wedding: {
    cardStyle:
      'border-maroon/65 bg-gradient-to-br from-maroon via-maroon-dark to-[#592622] text-ivory shadow-2xl',
    badgeStyle: 'bg-gold/25 text-gold-light border-gold/55',
    glowStyle: 'bg-gold/15',
    isFeatured: true,
  },
  feast: {
    cardStyle: 'border-emerald-700/35 bg-gradient-to-br from-ivory-light via-emerald-50/30 to-ivory',
    badgeStyle: 'bg-emerald-100/80 text-emerald-900 border-emerald-300',
    glowStyle: 'bg-emerald-600/10',
  },
};

export const EventsSection: React.FC<EventsSectionProps> = ({
  lang,
  events,
  venue,
  copy,
}) => {
  const [dayFilter, setDayFilter] = useState<'all' | 'day1' | 'day2'>('all');
  const directionsUrl = buildDirectionsUrl(venue);

  const filteredEvents = events.filter((evt) => {
    if (dayFilter === 'all') return true;
    const isDay1 = evt.calendar_start_iso.startsWith('20270128');
    return dayFilter === 'day1' ? isDay1 : !isDay1;
  });

  const tabs = [
    { key: 'all' as const, label: copy.allDays },
    { key: 'day1' as const, label: copy.day1Tab },
    { key: 'day2' as const, label: copy.day2Tab },
  ];

  return (
    <section
      id="events"
      className="bandhani-dots relative overflow-hidden border-y border-gold/30 bg-champagne/25 px-3.5 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        {/* Interactive Day Filter Pills (Mobile-Friendly) */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:mb-12">
          {tabs.map((tab) => {
            const active = dayFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setDayFilter(tab.key)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                  active
                    ? 'text-ivory'
                    : 'border border-gold/60 bg-ivory-light text-maroon hover:border-maroon'
                } ${lang === 'gu' ? 'gu-text' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="ceremonyDayPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-maroon shadow-md"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid — Clean 2-column editorial layout on desktop, full-width comfortable cards on mobile */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((evt, index) => {
              const cfg = THEME_CONFIG[evt.theme] ?? THEME_CONFIG.wedding;
              const isFeatured = Boolean(cfg.isFeatured);
              const title = lang === 'gu' ? evt.title_gu : evt.title_en;
              const altTitle = lang === 'gu' ? evt.title_en : evt.title_gu;
              const dateStr = lang === 'gu' ? evt.date_display_gu : evt.date_display_en;
              const dayStr = lang === 'gu' ? evt.day_gu : evt.day_en;
              const timeStr = lang === 'gu' ? evt.time_gu : evt.time_en;
              const venueStr = lang === 'gu' ? evt.venue_gu : evt.venue_en;
              const descStr = lang === 'gu' ? evt.description_gu : evt.description_en;

              const calendarUrl = buildGoogleCalendarUrl({
                title: `Shubh Vivah: ${evt.title_en} (${evt.title_gu}) — Aman & Mirali`,
                startIso: evt.calendar_start_iso,
                endIso: evt.calendar_end_iso,
                location: `${evt.venue_en}, ${venue.city_en}`,
                description: evt.description_en,
              });

              return (
                <motion.article
                  layout
                  key={evt.id}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-5 transition-shadow hover:shadow-xl sm:p-7 ${
                    cfg.cardStyle
                  } ${isFeatured ? 'md:col-span-2' : ''}`}
                >
                  {/* Decorative corner halo */}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl ${cfg.glowStyle}`}
                  />

                  <div>
                    {/* Top row: Date pill & Ceremony SVG Artwork */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                            cfg.badgeStyle
                          } ${lang === 'gu' ? 'gu-text text-xs' : ''}`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>
                            {dateStr} • {dayStr}
                          </span>
                        </span>

                        <h3
                          className={`mt-3 text-2xl font-bold sm:text-3xl ${
                            isFeatured ? 'text-gold-light' : 'text-maroon'
                          } ${lang === 'gu' ? 'gu-text' : 'font-serif'}`}
                        >
                          {title}
                        </h3>
                        <p
                          className={`text-xs font-medium ${
                            isFeatured ? 'text-ivory/80' : 'text-gold-dark'
                          }`}
                        >
                          {altTitle}
                        </p>
                      </div>

                      <div
                        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border ${
                          isFeatured
                            ? 'border-gold/50 bg-ivory/10'
                            : 'border-gold/45 bg-ivory-light/90 shadow-sm'
                        }`}
                      >
                        <CeremonyArtwork theme={evt.theme} />
                      </div>
                    </div>

                    {/* Time badge */}
                    <div
                      className={`mt-4 inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
                        isFeatured
                          ? 'border-gold/45 bg-ivory/10 text-gold-light'
                          : 'border-gold/40 bg-ivory text-maroon'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      <span className={lang === 'gu' ? 'gu-text' : ''}>{timeStr}</span>
                    </div>

                    {/* Description */}
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isFeatured ? 'text-ivory/90' : 'text-brown/85'
                      } ${lang === 'gu' ? 'gu-text' : ''}`}
                    >
                      {descStr}
                    </p>
                  </div>

                  {/* Bottom bar: Venue & Action Buttons */}
                  <div
                    className={`mt-5 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${
                      isFeatured ? 'border-gold/30' : 'border-gold/25'
                    }`}
                  >
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs ${
                        isFeatured ? 'text-ivory/85' : 'text-brown/80'
                      } ${lang === 'gu' ? 'gu-text' : ''}`}
                    >
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isFeatured ? 'text-gold-light' : 'text-maroon'
                        }`}
                      />
                      <span>{venueStr}</span>
                    </p>

                    <div className="flex items-center gap-2">
                      <a
                        href={calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition sm:flex-initial ${
                          isFeatured
                            ? 'border-gold/60 bg-ivory/10 text-ivory hover:bg-ivory/20'
                            : 'border-gold/60 bg-ivory text-maroon hover:bg-champagne/50'
                        }`}
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        <span className={lang === 'gu' ? 'gu-text' : ''}>{copy.addToCalendar}</span>
                      </a>

                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition sm:flex-initial ${
                          isFeatured
                            ? 'bg-gold text-brown hover:bg-gold-light'
                            : 'bg-maroon text-ivory hover:bg-maroon-dark'
                        }`}
                      >
                        <Navigation className="h-3 w-3" />
                        <span className={lang === 'gu' ? 'gu-text' : ''}>{copy.getDirections}</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
