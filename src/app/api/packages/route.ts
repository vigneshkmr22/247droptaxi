import { api } from '@/lib/http';
import { fareConfig } from '@/lib/config';

export const GET = api(() => fareConfig.packages);

// Cached catalogue data (see lib/catalog.ts); regenerated at most every 6 hours.
export const revalidate = 21600;
