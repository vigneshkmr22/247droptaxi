import 'server-only';
import { revalidateTag } from 'next/cache';

// Public catalog data (cities, routes, vehicles, FAQs, settings) changes rarely, but the Neon
// Free plan only includes 100 CU-hours/month: if every visitor wakes the database, the compute
// never scales to zero and the quota is exhausted, which then takes the whole site down.
//
// So public reads are cached for hours (see the TTLs in catalog.ts / settings.ts), pages are
// ISR (revalidate = 21600), and the raw database rows also go through Next's shared data cache
// (unstable_cache, tagged DB_CACHE_TAG) so many server instances share one database read.
// Admin edits call clearCaches(), which drops the in-memory entries and revalidates the shared
// tag; anything not invalidated that way appears within the TTL (catalogue 6h, settings 1h).
//
// When the database is unavailable (e.g. Neon quota suspended), loaders fall back to the bundled
// seed data in data/*.json instead of crashing the page. A fallback result is only kept for
// FALLBACK_TTL_MS so the site recovers by itself soon after the database comes back, without
// hammering a suspended database on every request in the meantime.

export const DB_CACHE_TAG = 'db-data';
export const CATALOG_TTL_MS = 6 * 3_600_000; // 6 hours
export const SETTINGS_TTL_MS = 3_600_000; // 1 hour
export const FALLBACK_TTL_MS = 15 * 60_000; // retry the database after 15 minutes

// Kept for compatibility with older imports.
export const TTL_MS = CATALOG_TTL_MS;

const store = new Map<string, { value: Promise<unknown>; expires: number }>();

interface CacheOptions<T> {
  ttlMs?: number;
  /** Value to serve (for FALLBACK_TTL_MS) when `load` fails, instead of throwing. */
  fallback?: () => T;
}

/** Returns the cached value for `key`, or runs `load` once (concurrent callers share the same call). */
export function cached<T>(key: string, load: () => Promise<T>, options: CacheOptions<T> = {}): Promise<T> {
  const hit = store.get(key);
  if (hit && hit.expires > Date.now()) return hit.value as Promise<T>;
  const value = load().then(
    (v) => {
      store.set(key, { value: Promise.resolve(v), expires: Date.now() + (options.ttlMs ?? CATALOG_TTL_MS) });
      return v;
    },
    (e) => {
      if (!options.fallback) {
        store.delete(key); // never keep a failure with no fallback
        throw e;
      }
      console.error(`Database read "${key}" failed; serving bundled fallback data`, e);
      const fallback = options.fallback();
      store.set(key, { value: Promise.resolve(fallback), expires: Date.now() + FALLBACK_TTL_MS });
      return fallback;
    },
  );
  // Share the in-flight call; the handlers above replace it with the settled value/expiry.
  store.set(key, { value, expires: Date.now() + (options.ttlMs ?? CATALOG_TTL_MS) });
  return value;
}

export function clearCaches(): void {
  store.clear();
  try {
    revalidateTag(DB_CACHE_TAG);
  } catch {
    // Outside a request/render context (e.g. a script) there is no data cache to revalidate.
  }
}
