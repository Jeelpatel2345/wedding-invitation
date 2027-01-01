import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  buildDirectionsUrl,
  buildSearchMapsUrl,
  getGoogleMapsApiKey,
} from '../../services/maps';
import { Language, VenueInfo } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface VenueSectionProps {
  lang: Language;
  venue: VenueInfo;
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    unconfirmedBadge: string;
    confirmedBadge: string;
    venueNameLabel: string;
    addressLabel: string;
    cityLabel: string;
    openGoogleMaps: string;
    getDirections: string;
    mapFallbackTitle: string;
    mapFallbackDesc: string;
  };
}

declare global {
  interface Window {
    google?: {
      maps: {
        Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
        Marker: new (opts: Record<string, unknown>) => unknown;
        Geocoder: new () => {
          geocode: (
            req: { address: string },
            cb: (results: Array<{ geometry: { location: unknown } }> | null, status: string) => void
          ) => void;
        };
      };
    };
  }
}

export const VenueSection: React.FC<VenueSectionProps> = ({ lang, venue, copy }) => {
  const apiKey = getGoogleMapsApiKey();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  const directionsUrl = buildDirectionsUrl(venue);
  const searchUrl = buildSearchMapsUrl(venue);

  useEffect(() => {
    if (!apiKey || !mapContainerRef.current) return;

    const initMap = () => {
      const googleMaps = window.google?.maps;
      if (!googleMaps || !mapContainerRef.current) return;
      try {
        const defaultCenter = { lat: venue.latitude || 21.0485, lng: venue.longitude || 70.5316 };
        const map = new googleMaps.Map(mapContainerRef.current, {
          center: defaultCenter,
          zoom: 15,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        const geocoder = new googleMaps.Geocoder();
        geocoder.geocode({ address: venue.maps_query }, (results, status) => {
          if (status === 'OK' && results && results[0]) {
            const loc = results[0].geometry.location;
            (map as { setCenter: (l: unknown) => void }).setCenter(loc);
            new googleMaps.Marker({
              map,
              position: loc,
              title: venue.name_en,
            });
          } else {
            new googleMaps.Marker({
              map,
              position: defaultCenter,
              title: venue.name_en,
            });
          }
        });
        setMapReady(true);
      } catch {
        setMapFailed(true);
      }
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const scriptId = 'google-maps-js-sdk';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', initMap);
      return () => existing.removeEventListener('load', initMap);
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = initMap;
    script.onerror = () => setMapFailed(true);
    document.head.appendChild(script);
  }, [apiKey, venue.latitude, venue.longitude, venue.maps_query, venue.name_en]);

  const venueName = lang === 'gu' ? venue.name_gu : venue.name_en;
  const address = lang === 'gu' ? venue.address_gu : venue.address_en;
  const city = lang === 'gu' ? venue.city_gu : venue.city_en;
  const desc = lang === 'gu' ? venue.description_gu : venue.description_en;

  return (
    <section id="venue" className="paper-texture px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="royal-frame grid overflow-hidden rounded-3xl bg-ivory-light md:grid-cols-12"
        >
          {/* Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
            <div>
              <span
                className={`inline-block rounded-full border px-3 py-1 text-[11px] font-semibold ${
                  venue.is_confirmed
                    ? 'border-sage/35 bg-sage/10 text-sage'
                    : 'border-gold/50 bg-champagne/50 text-gold-dark'
                } ${lang === 'gu' ? 'gu-text' : ''}`}
              >
                {venue.is_confirmed ? copy.confirmedBadge : copy.unconfirmedBadge}
              </span>

              <h3
                className={`mt-4 text-2xl font-semibold text-maroon ${
                  lang === 'gu' ? 'gu-text' : 'font-serif text-3xl'
                }`}
              >
                {venueName}
              </h3>

              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {copy.addressLabel}
                  </dt>
                  <dd className={`mt-0.5 text-brown/90 ${lang === 'gu' ? 'gu-text' : ''}`}>
                    {address}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {copy.cityLabel}
                  </dt>
                  <dd className={`mt-0.5 text-brown/90 ${lang === 'gu' ? 'gu-text' : ''}`}>
                    {city}
                  </dd>
                </div>
              </dl>

              <p
                className={`mt-4 text-xs leading-relaxed text-brown/75 ${
                  lang === 'gu' ? 'gu-text text-sm' : ''
                }`}
              >
                {desc}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row md:flex-col">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory shadow transition hover:bg-maroon-dark"
              >
                <Navigation className="h-4 w-4 text-gold-light" />
                <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                  {copy.getDirections}
                </span>
              </a>

              <a
                href={searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-ivory px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon transition hover:bg-champagne/50"
              >
                <ExternalLink className="h-4 w-4 text-gold-dark" />
                <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                  {copy.openGoogleMaps}
                </span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map or Safe Functional Fallback */}
          <div className="relative min-h-[300px] border-t border-gold/30 bg-champagne/30 md:col-span-7 md:border-l md:border-t-0">
            {apiKey && !mapFailed ? (
              <>
                <div ref={mapContainerRef} className="h-full min-h-[340px] w-full" />
                {!mapReady && (
                  <div className="absolute inset-0 flex items-center justify-center bg-ivory/80 text-sm text-maroon">
                    Loading Google Maps...
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-champagne/50 via-ivory to-champagne/40 p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-maroon text-ivory shadow-lg">
                  <MapPin className="h-7 w-7 text-gold-light" />
                </div>
                <h4
                  className={`text-xl font-semibold text-maroon ${
                    lang === 'gu' ? 'gu-text' : 'font-serif text-2xl'
                  }`}
                >
                  {venueName}
                </h4>
                <p className="mt-1 text-xs font-medium text-gold-dark">{city}</p>
                <p
                  className={`mt-3 max-w-sm text-xs leading-relaxed text-brown/75 ${
                    lang === 'gu' ? 'gu-text' : ''
                  }`}
                >
                  {copy.mapFallbackDesc}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold bg-ivory-light px-5 py-2 text-xs font-semibold text-maroon shadow-sm transition hover:bg-champagne"
                >
                  <Navigation className="h-3.5 w-3.5 text-maroon" />
                  <span className={lang === 'gu' ? 'gu-text' : ''}>{copy.openGoogleMaps}</span>
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
