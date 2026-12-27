import 'server-only';
import { unstable_cache } from 'next/cache';
import { query } from './db';
import { cached, clearCaches, DB_CACHE_TAG, SETTINGS_TTL_MS } from './cache';
import { fallbackSettings } from './fallback-data';
import { fallbackSupportPhone, fallbackWhatsappNumber } from './config';

export interface Settings {
  gstEnabled: boolean;
  packageEnabled: boolean;
  placesEnabled: boolean;
  supportPhone: string;
  whatsappNumber: string;
}

/**
 * Staff-editable switches. Cached for an hour (shared across instances via the Next data
 * cache) so public pages do not wake Neon on every visit; an admin save clears the caches,
 * and other instances catch up within the hour. If the database cannot be read, bundled
 * fallback settings (with the office phone/WhatsApp) are served instead of crashing.
 */
export function getSettings(): Promise<Settings> {
  return cached('settings', () => loadSettingsCached(), {
    ttlMs: SETTINGS_TTL_MS,
    fallback: fallbackSettings,
  });
}

const loadSettingsCached = unstable_cache(loadSettings, ['settings'], {
  revalidate: SETTINGS_TTL_MS / 1000,
  tags: [DB_CACHE_TAG],
});

/** Live settings straight from the database, for /admin. Throws when the database is down. */
export function getSettingsLive(): Promise<Settings> {
  return loadSettings();
}

async function loadSettings(): Promise<Settings> {
  const rows = await query<{ setting_key: string; setting_value: string }>('SELECT setting_key, setting_value FROM app_settings');
  const m = new Map(rows.map((r) => [r.setting_key, r.setting_value]));
  return {
    gstEnabled: m.get('gst_enabled') === 'true', // off unless switched on
    packageEnabled: m.get('package_enabled') !== 'false', // on unless switched off
    placesEnabled: m.get('places_enabled') !== 'false',
    supportPhone: m.get('support_phone') ?? fallbackSupportPhone,
    whatsappNumber: m.get('whatsapp_number') ?? fallbackWhatsappNumber,
  };
}

const KEYS: Record<keyof Settings, string> = {
  gstEnabled: 'gst_enabled',
  packageEnabled: 'package_enabled',
  placesEnabled: 'places_enabled',
  supportPhone: 'support_phone',
  whatsappNumber: 'whatsapp_number',
};

export async function saveSetting(key: keyof Settings, value: string | boolean): Promise<void> {
  await query(
    `INSERT INTO app_settings (setting_key, setting_value) VALUES ($1, $2)
     ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value`,
    [KEYS[key], String(value)],
  );
  clearCaches();
}
