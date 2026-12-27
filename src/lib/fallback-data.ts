import 'server-only';
import citiesJson from '../../data/cities.json';
import vehiclesJson from '../../data/vehicles.json';
import routesJson from '../../data/routes.json';
import cityImagesJson from '../../data/city_images.json';
import addedCityImagesJson from '../../data/city_images_added.json';
import faqsJson from '../../data/faqs.json';
import settingsJson from '../../data/settings.json';
import { fallbackSupportPhone, fallbackWhatsappNumber } from './config';
import type { CityImageInfo, Faq } from './types';

// Bundled copies of the catalogue, from the same data/*.json the seed loads into an empty
// database. Public pages serve these when Neon cannot be read (quota suspended, outage, or a
// brand-new database with no tables yet) so the site keeps taking bookings by phone/WhatsApp
// instead of showing an application error. They are a snapshot: admin edits made since the
// snapshot was taken only show again once the database is readable (see lib/cache.ts).

export interface FallbackVehicleRow {
  id: number; name: string; seats: number; rate_per_km: number; driver_allowance: number;
  round_trip_rate_per_km: number; round_trip_driver_allowance: number; image_file: string | null; is_active: boolean;
}

export interface FallbackCityRow {
  id: number; name: string; slug: string; state: string; latitude: number; longitude: number;
  description: string | null; details: string | null; popular_spots: string[] | null; is_active: boolean;
}

export interface FallbackRouteRow {
  id: number; slug: string; distance_km: number; duration_minutes: number; highway: string | null; toll_plazas: number;
  summary_text: string | null; is_indexable: boolean; from_slug: string; to_slug: string; from_name: string; to_name: string;
}

export interface FallbackImageRow {
  city_id: number; file_name: string; credit: string | null; source_url: string | null;
}

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);

export const fallbackVehicleRows = (): FallbackVehicleRow[] =>
  (vehiclesJson as FallbackVehicleRow[])
    .filter((v) => v.is_active)
    .sort((a, b) => a.rate_per_km - b.rate_per_km || a.id - b.id);

const allCityRows = (): FallbackCityRow[] =>
  (citiesJson as FallbackCityRow[]).map((c) => ({ ...c, is_active: c.is_active ?? true }));

export const fallbackActiveCityRows = (): FallbackCityRow[] =>
  allCityRows().filter((c) => c.is_active).sort(byName);

export const fallbackCityRowBySlug = (slug: string): FallbackCityRow | null =>
  allCityRows().find((c) => c.slug === slug) ?? null;

export const fallbackRouteRows = (): FallbackRouteRow[] => {
  const cityById = new Map(allCityRows().map((c) => [c.id, c]));
  return (routesJson as Array<Record<string, unknown>>)
    .flatMap((r) => {
      const from = cityById.get(Number(r.from_city_id));
      const to = cityById.get(Number(r.to_city_id));
      if (!from || !to) return [];
      return [{
        id: Number(r.id), slug: String(r.slug), distance_km: Number(r.distance_km),
        duration_minutes: Number(r.duration_minutes), highway: (r.highway as string | null) ?? null,
        toll_plazas: Number(r.toll_plazas ?? 0), summary_text: (r.summary_text as string | null) ?? null,
        is_indexable: Boolean(r.is_indexable), from_slug: from.slug, to_slug: to.slug,
        from_name: from.name, to_name: to.name,
      }];
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
};

/**
 * City photos from the seed plus the later bundled additions (data/city_images_added.json),
 * merged the same way addBundledPhotos() inserts them: only when the file is not already
 * listed and the city has fewer than 3 photos. This is read-only — public page views must
 * never write to the database.
 */
export const fallbackImageRows = (): FallbackImageRow[] => {
  const rows: FallbackImageRow[] = [...(cityImagesJson as FallbackImageRow[])];
  const cityBySlug = new Map(allCityRows().map((c) => [c.slug, c]));
  for (const added of addedCityImagesJson as Array<{ city_slug: string; file_name: string; sort_order?: number }>) {
    const city = cityBySlug.get(added.city_slug);
    if (!city) continue;
    if (rows.some((r) => r.file_name === added.file_name)) continue;
    if (rows.filter((r) => r.city_id === city.id).length >= 3) continue;
    rows.push({ city_id: city.id, file_name: added.file_name, credit: null, source_url: null });
  }
  return rows;
};

export const fallbackImagesByCity = (): Map<number, CityImageInfo[]> => {
  const map = new Map<number, CityImageInfo[]>();
  for (const r of fallbackImageRows()) {
    const list = map.get(Number(r.city_id)) ?? [];
    list.push({ fileName: r.file_name, credit: r.credit, sourceUrl: r.source_url });
    map.set(Number(r.city_id), list);
  }
  return map;
};

export const fallbackFaqs = (): Faq[] =>
  (faqsJson as Array<{ question: string; answer: string; route_id: number | null; sort_order?: number; id: number }>)
    .filter((f) => f.route_id === null)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id)
    .map((f) => ({ question: f.question, answer: f.answer }));

/**
 * Switches from the seed settings, but contact numbers from config: the seed phone is stale,
 * while the office number in config/notify is the one customers actually reach.
 */
export const fallbackSettings = () => {
  const m = new Map((settingsJson as Array<{ key: string; value: string }>).map((s) => [s.key, s.value]));
  return {
    gstEnabled: m.get('gst_enabled') === 'true',
    packageEnabled: m.get('package_enabled') !== 'false',
    placesEnabled: m.get('places_enabled') !== 'false',
    supportPhone: fallbackSupportPhone,
    whatsappNumber: fallbackWhatsappNumber,
  };
};
