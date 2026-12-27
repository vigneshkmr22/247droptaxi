import 'server-only';
import { query } from './db';
import { clearCaches } from './cache';
import addedCityImages from '../../data/city_images_added.json';

// Bundled city photos added after launch (data/city_images_added.json). A photo is inserted when its file is not in
// city_images yet and the city has fewer than 3 photos; existing rows are never changed.
//
// This only runs from the seed (the /admin setup button). Public page views must never write to
// the database: the old addedPhotosReady() ran a marker-row INSERT on the first city read of
// every server instance, waking Neon (and failing) on ordinary traffic. When the database is
// unavailable, lib/fallback-data.ts merges these photos into the fallback snapshot read-only.
const INSERT = `INSERT INTO city_images (city_id, file_name, sort_order)
  SELECT c.id, x.file_name, COALESCE(x.sort_order, 0)
  FROM jsonb_to_recordset($1::jsonb) AS x(city_slug text, file_name text, sort_order int)
  JOIN cities c ON c.slug = x.city_slug
  WHERE NOT EXISTS (SELECT 1 FROM city_images i WHERE i.file_name = x.file_name)
    AND (SELECT count(*) FROM city_images i WHERE i.city_id = c.id) < 3`;

const LIST = JSON.stringify(addedCityImages);

/** Used by the seed (the /admin setup button): adds any listed photo that is missing. Returns how many were added. */
export async function addBundledPhotos(): Promise<number> {
  const rows = await query(`${INSERT} RETURNING id`, [LIST]);
  if (rows.length) clearCaches();
  return rows.length;
}
