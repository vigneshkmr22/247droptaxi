import { api, ApiError, clientIp, rateLimit, readJson } from '@/lib/http';
import { createBooking, usesPlaces } from '@/lib/bookings';
import { fallbackSupportPhone } from '@/lib/config';
import type { BookingRequest } from '@/lib/types';

export const POST = api(async (req) => {
  const body = await readJson<BookingRequest>(req);
  if (usesPlaces(body)) rateLimit(`booking:${clientIp(req)}`, 20, 60_000);
  try {
    return await createBooking(body, clientIp(req));
  } catch (e) {
    if (e instanceof ApiError) throw e;
    // Never lose the lead silently or show a bare 500: the form also offers WhatsApp/call.
    console.error('Booking failed', e);
    throw new ApiError(503, `Online booking is temporarily unavailable. Please WhatsApp or call us on ${fallbackSupportPhone} and we will book your trip.`);
  }
}, 201);
