import { api } from '@/lib/http';
import { sharedFaqs } from '@/lib/catalog';

export const GET = api(() => sharedFaqs());

// Cached catalogue data (see lib/catalog.ts); regenerated at most every 6 hours.
export const revalidate = 21600;
