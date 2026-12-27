import { api } from '@/lib/http';
import { indexableRoutes } from '@/lib/catalog';

export const GET = api(() => indexableRoutes());

// Cached catalogue data (see lib/catalog.ts); regenerated at most every 6 hours.
export const revalidate = 21600;
