import { VenueInfo } from '../types/wedding';

export function getGoogleMapsApiKey(): string | undefined {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  if (!key || key.includes('your-google-maps-api-key')) return undefined;
  return key;
}

export function buildDirectionsUrl(venue: Pick<VenueInfo, 'maps_query' | 'name_en' | 'city_en'>): string {
  const query = encodeURIComponent(venue.maps_query || `${venue.name_en}, ${venue.city_en}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
}

export function buildSearchMapsUrl(venue: Pick<VenueInfo, 'maps_query' | 'name_en' | 'city_en'>): string {
  const query = encodeURIComponent(venue.maps_query || `${venue.name_en}, ${venue.city_en}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  startIso: string;
  endIso: string;
  location: string;
  description: string;
}): string {
  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', params.title);
  url.searchParams.set('dates', `${params.startIso}/${params.endIso}`);
  url.searchParams.set('ctz', 'Asia/Kolkata');
  url.searchParams.set('location', params.location);
  url.searchParams.set('details', params.description);
  return url.toString();
}
