import 'server-only';
import { unstable_cache } from 'next/cache';
import { query, one } from './db';
import { cached, CATALOG_TTL_MS, DB_CACHE_TAG } from './cache';
import { getSettings } from './settings';
import { fareConfig } from './config';
import { quote, type Vehicle } from './fare';
import { ApiError } from './http';
import type { City, CityDetail, CityImageInfo, Faq, RouteItem, RouteResponse, Tariff } from './types';
import {
  fallbackActiveCityRows, fallbackCityRowBySlug, fallbackFaqs, fallbackImageRows,
  fallbackRouteRows, fallbackVehicleRows,
} from './fallback-data';

// Public catalogue reads are cached for 6 hours, shared across instances through Next's data
// cache (unstable_cache) plus a per-instance layer in lib/cache.ts. That keeps Neon asleep
// between revalidations, which is what makes the Free plan's 100 CU-hours last the month.
// Admin edits clear the caches; anything missed appears within 6 hours (settings: 1 hour).
// If Neon cannot be read at all (quota suspended/outage), the bundled data/*.json snapshot is
// served instead, retrying the database after 15 minutes. Public reads never write.

const REVALIDATE_S = CATALOG_TTL_MS / 1000;
const shared = <T>(key: string, load: () => Promise<T>) =>
  unstable_cache(load, [key], { revalidate: REVALIDATE_S, tags: [DB_CACHE_TAG] });

interface VehicleRow {
  id: number; name: string; seats: number; rate_per_km: number; driver_allowance: number;
  round_trip_rate_per_km: number; round_trip_driver_allowance: number; image_file: string | null; is_active: boolean;
}

const VEHICLE_COLS = `id, name, seats, rate_per_km::float8 AS rate_per_km, driver_allowance::float8 AS driver_allowance,
  round_trip_rate_per_km::float8 AS round_trip_rate_per_km, round_trip_driver_allowance::float8 AS round_trip_driver_allowance,
  image_file, is_active`;

export const toVehicle = (r: VehicleRow): Vehicle => ({
  id: Number(r.id), name: r.name, seats: Number(r.seats), ratePerKm: Number(r.rate_per_km),
  driverAllowance: Number(r.driver_allowance), roundTripRatePerKm: Number(r.round_trip_rate_per_km),
  roundTripDriverAllowance: Number(r.round_trip_driver_allowance), imageFile: r.image_file, active: r.is_active,
});

const loadVehicleRows = shared('vehicle-rows', () =>
  query<VehicleRow>(`SELECT ${VEHICLE_COLS} FROM vehicle_types WHERE is_active ORDER BY rate_per_km, id`));

/** Active vehicles ordered by rate, so the first one gives the lowest total. */
export function activeVehicles(): Promise<Vehicle[]> {
  return cached('vehicles', async () => (await loadVehicleRows()).map(toVehicle), {
    fallback: () => fallbackVehicleRows().map(toVehicle),
  });
}

/** Every vehicle, live from the database, for /admin. */
export async function allVehicles(): Promise<Vehicle[]> {
  return (await query<VehicleRow>(`SELECT ${VEHICLE_COLS} FROM vehicle_types ORDER BY id`)).map(toVehicle);
}

export async function vehicleById(id: number): Promise<Vehicle | null> {
  const hit = (await activeVehicles()).find((v) => v.id === id);
  if (hit) return hit;
  try {
    const r = await one<VehicleRow>(`SELECT ${VEHICLE_COLS} FROM vehicle_types WHERE id = $1`, [id]);
    return r ? toVehicle(r) : null;
  } catch (e) {
    // Database down and the vehicle is not in the cached/fallback active list: treat as unknown
    // rather than crashing a booking or admin request.
    console.error('vehicleById database read failed', e);
    return null;
  }
}

export interface CityRow {
  id: number; name: string; slug: string; state: string; latitude: number; longitude: number;
  description: string | null; details: string | null; popular_spots: string[] | null; is_active: boolean;
}
const CITY_COLS = `id, name, slug, state, latitude::float8 AS latitude, longitude::float8 AS longitude, description, details, popular_spots, is_active`;

const loadCityRows = shared('city-rows', () =>
  query<CityRow>(`SELECT ${CITY_COLS} FROM cities WHERE is_active ORDER BY name`));

export const activeCityRows = (): Promise<CityRow[]> =>
  cached('cities', () => loadCityRows(), { fallback: fallbackActiveCityRows });

export async function cityRowBySlug(slug: string): Promise<CityRow | null> {
  const hit = (await activeCityRows()).find((c) => c.slug === slug);
  if (hit) return hit;
  // Not an active city in the cache: it may be inactive, newly added, or only in the fallback
  // snapshot. One live lookup keeps admin/booking behaviour correct without a query per page.
  try {
    return await one<CityRow>(`SELECT ${CITY_COLS} FROM cities WHERE slug = $1`, [slug]);
  } catch (e) {
    console.error('cityRowBySlug database read failed; using fallback snapshot', e);
    return fallbackCityRowBySlug(slug);
  }
}

export interface RouteRow {
  id: number; slug: string; distance_km: number; duration_minutes: number; highway: string | null; toll_plazas: number;
  summary_text: string | null; is_indexable: boolean; from_slug: string; to_slug: string; from_name: string; to_name: string;
}
const ROUTE_SELECT = `SELECT r.id, r.slug, r.distance_km::float8 AS distance_km, r.duration_minutes, r.highway, r.toll_plazas,
  r.summary_text, r.is_indexable, fc.slug AS from_slug, tc.slug AS to_slug, fc.name AS from_name, tc.name AS to_name
  FROM routes r JOIN cities fc ON fc.id = r.from_city_id JOIN cities tc ON tc.id = r.to_city_id`;

// All stored routes in one cached read (~244 rows); every route lookup below is then in-memory
// instead of a database query per route page, quote or sitemap request.
const loadRouteRows = shared('route-rows', () => query<RouteRow>(`${ROUTE_SELECT} ORDER BY r.slug`));

// Bundled routes (data/routes.json) that are not in the database yet are merged in, so new
// routes added in code go live on deploy without a database insert. Database rows win on slug
// conflicts, so admin edits to existing routes still take precedence.
const mergeBundledRoutes = (dbRows: RouteRow[]): RouteRow[] => {
  const slugs = new Set(dbRows.map((r) => r.slug));
  const extra = fallbackRouteRows().filter((r) => !slugs.has(r.slug));
  return extra.length ? [...dbRows, ...extra].sort((a, b) => a.slug.localeCompare(b.slug)) : dbRows;
};

export const routeRows = async (): Promise<RouteRow[]> =>
  mergeBundledRoutes(await cached('routes', () => loadRouteRows(), { fallback: fallbackRouteRows }));

export async function routeBySlug(slug: string): Promise<RouteRow | null> {
  return (await routeRows()).find((r) => r.slug === slug) ?? null;
}

export async function routeByCities(from: string, to: string): Promise<RouteRow | null> {
  return (await routeRows()).find((r) => r.from_slug === from && r.to_slug === to) ?? null;
}

interface ImageRow { city_id: number; file_name: string; credit: string | null; source_url: string | null }

const loadImageRows = shared('image-rows', () =>
  query<ImageRow>('SELECT city_id, file_name, credit, source_url FROM city_images ORDER BY city_id, sort_order, id'));

async function imagesByCity(): Promise<Map<number, CityImageInfo[]>> {
  const rows = await cached('city-images', () => loadImageRows(), { fallback: fallbackImageRows });
  const map = new Map<number, CityImageInfo[]>();
  for (const r of rows) {
    const list = map.get(Number(r.city_id)) ?? [];
    list.push({ fileName: r.file_name, credit: r.credit, sourceUrl: r.source_url });
    map.set(Number(r.city_id), list);
  }
  return map;
}

const spots = (c: CityRow): string[] => (Array.isArray(c.popular_spots) ? c.popular_spots : []);

/** Active cities for the dropdowns, city cards and sitemap. `hasRoutes` is true when the city is on any stored route. */
export async function activeCities(): Promise<City[]> {
  const [cities, images, routes] = await Promise.all([activeCityRows(), imagesByCity(), routeRows()]);
  const has = new Set(routes.flatMap((r) => [r.from_slug, r.to_slug]));
  return cities.map((c) => ({
    name: c.name, slug: c.slug, state: c.state, description: c.description, popularSpots: spots(c),
    images: images.get(Number(c.id)) ?? [], hasRoutes: has.has(c.slug),
  }));
}

/**
 * Loads every cached catalogue read in parallel. Call before sequential lookups so a slow or
 * hanging database costs one timeout total, not one per loader in sequence.
 */
export async function warmCatalog(): Promise<void> {
  await Promise.all([activeVehicles(), activeCityRows(), routeRows(), imagesByCity(), getSettings()]);
}

export async function cheapestVehicleAndGst() {
  const [vehicles, settings] = await Promise.all([activeVehicles(), getSettings()]);
  return { cheapest: vehicles[0] ?? null, gstRate: settings.gstEnabled ? fareConfig.gstRate : 0 };
}

/** Every stored route (both directions) is open to search engines; these slugs feed the sitemap. */
export async function storedRouteSlugs(): Promise<{ slug: string }[]> {
  return (await routeRows()).map((r) => ({ slug: r.slug }));
}

/** The featured routes (is_indexable, one direction per pair), each with the lowest total fare; feeds the home page list. */
export async function indexableRoutes(): Promise<RouteItem[]> {
  const [{ cheapest, gstRate }, rows] = await Promise.all([cheapestVehicleAndGst(), routeRows()]);
  return rows
    .filter((r) => r.is_indexable)
    .map((r) => ({
      slug: r.slug, from: r.from_name, to: r.to_name, distanceKm: Number(r.distance_km),
      fromFare: cheapest ? quote(Number(r.distance_km), cheapest, gstRate).total : null,
    }));
}

/** Stored routes for the given slugs, in the order asked for, each with the lowest total fare. Missing slugs are skipped. */
export async function routesBySlugs(slugs: string[]): Promise<RouteItem[]> {
  const [{ cheapest, gstRate }, rows] = await Promise.all([cheapestVehicleAndGst(), routeRows()]);
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  return slugs.flatMap((slug) => {
    const r = bySlug.get(slug);
    if (!r) return [];
    return [{
      slug: r.slug, from: r.from_name, to: r.to_name, distanceKm: Number(r.distance_km),
      fromFare: cheapest ? quote(Number(r.distance_km), cheapest, gstRate).total : null,
    }];
  });
}

/** Destinations travellers ask for most, so city pages lead with them instead of alphabetical order. */
const POPULAR_DESTINATIONS = ['bangalore', 'chennai', 'pondicherry', 'coimbatore', 'madurai', 'ooty', 'salem',
  'trichy', 'kodaikanal', 'vellore', 'thanjavur', 'rameswaram', 'kanniyakumari', 'tiruppur', 'erode'];

/**
 * One city with its overview and its stored (indexable) routes only, popular destinations first.
 * Estimated routes to every other city are deliberately not linked: they are noindex pages, and
 * linking ~85 of them from every city page wasted crawl budget. Other destinations are still
 * quotable through the booking form's city search.
 */
export async function cityDetail(slug: string): Promise<CityDetail> {
  await warmCatalog();
  const city = await cityRowBySlug(slug);
  if (!city || !city.is_active) throw new ApiError(404, 'City not found');
  const [{ cheapest, gstRate }, stored, images] = await Promise.all([
    cheapestVehicleAndGst(),
    routeRows().then((rows) => rows.filter((r) => r.from_slug === slug)),
    imagesByCity().then((m) => m.get(Number(city.id)) ?? []),
  ]);
  const rank = (toSlug: string) => {
    const i = POPULAR_DESTINATIONS.indexOf(toSlug);
    return i === -1 ? POPULAR_DESTINATIONS.length : i;
  };
  const routes: RouteItem[] = [...stored]
    .sort((a, b) => rank(a.to_slug) - rank(b.to_slug) || Number(b.distance_km) - Number(a.distance_km))
    .map((r) => ({ slug: r.slug, from: r.from_name, to: r.to_name, distanceKm: Number(r.distance_km), estimated: false,
      fromFare: cheapest ? quote(Number(r.distance_km), cheapest, gstRate).total : null }));
  return {
    name: city.name, slug: city.slug, state: city.state, description: city.description, details: city.details,
    popularSpots: spots(city), hasRoutes: routes.length > 0, routes, images,
  };
}

export async function routeResponse(r: RouteRow): Promise<RouteResponse> {
  const [{ gstRate }, vehicles] = await Promise.all([cheapestVehicleAndGst(), activeVehicles()]);
  return {
    slug: r.slug, from: r.from_name, to: r.to_name, distanceKm: Number(r.distance_km), durationMinutes: Number(r.duration_minutes),
    highway: r.highway, tollPlazas: Number(r.toll_plazas), summary: r.summary_text, indexable: true,
    quotes: vehicles.map((v) => quote(Number(r.distance_km), v, gstRate)), estimated: false,
  };
}

export async function routeQuote(from: string, to: string): Promise<RouteResponse> {
  const r = await routeByCities(from, to);
  if (!r) throw new ApiError(404, 'No route for these cities');
  return routeResponse(r);
}

/** The two active cities a slug such as ambur-to-chennai-taxi names. */
export async function citiesOfRouteSlug(slug: string): Promise<[CityRow, CityRow] | null> {
  if (!slug.endsWith('-taxi')) return null;
  const core = slug.slice(0, -'-taxi'.length);
  const bySlug = new Map((await activeCityRows()).map((c) => [c.slug, c]));
  for (let i = core.indexOf('-to-'); i > 0; i = core.indexOf('-to-', i + 1)) {
    const a = bySlug.get(core.slice(0, i));
    const b = bySlug.get(core.slice(i + 4));
    if (a?.is_active && b?.is_active && a.slug !== b.slug) return [a, b];
  }
  return null;
}

export async function tariff(): Promise<Tariff> {
  const [vehicles, settings] = await Promise.all([activeVehicles(), getSettings()]);
  return {
    minKm: fareConfig.minKm, roundTripMinKmPerDay: fareConfig.roundTripMinKmPerDay, gstEnabled: settings.gstEnabled,
    packageEnabled: settings.packageEnabled, gstRate: fareConfig.gstRate,
    vehicles: vehicles.map((v) => ({
      id: v.id, name: v.name, seats: v.seats, ratePerKm: v.ratePerKm, driverAllowance: v.driverAllowance,
      roundTripRatePerKm: v.roundTripRatePerKm, roundTripDriverAllowance: v.roundTripDriverAllowance, image: v.imageFile,
    })),
  };
}

const loadFaqs = shared('faqs', () =>
  query<Faq>('SELECT question, answer FROM route_faqs WHERE route_id IS NULL ORDER BY sort_order, id'));

export function sharedFaqs(): Promise<Faq[]> {
  return cached('faqs', () => loadFaqs(), { fallback: fallbackFaqs });
}

export async function contactInfo() {
  const s = await getSettings();
  return { phone: s.supportPhone, whatsapp: s.whatsappNumber };
}
