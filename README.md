# droptaxi (Vercel edition)

The same one-way drop-taxi site as `D:\Project cab`, rebuilt so the whole thing runs on Vercel:

| Old project | This project |
| --- | --- |
| Angular 18 + Express SSR | Next.js 15 (App Router, React 19, TypeScript) |
| Spring Boot API | Route handlers under `src/app/api` (same URLs and JSON) |
| MySQL | Postgres (Neon, via the Vercel Marketplace) |
| Uploads on disk | Vercel Blob |

Prices, trip types, the admin page (`/admin`) and the staff switches work as before. There are no tests yet.

## Run it locally

```
npm install
cp .env.example .env.local     # set ADMIN_TOKEN at least
npm run seed                   # builds a local database in .data/ and loads the cities, routes, vehicles and photos
npm run dev                    # http://localhost:3000   (admin: /admin)
```

With no `DATABASE_URL` the app uses PGlite, a Postgres that runs inside Node, so no account or install is needed.
`npm run seed:reset` wipes the database and loads the starting data again.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project**, import the repository, keep the defaults (Framework: Next.js).
3. In the project open **Storage** and add a **Postgres** database (Neon). Vercel adds `DATABASE_URL` for you.
4. Still in **Storage**, add a **Blob** store. Vercel adds `BLOB_READ_WRITE_TOKEN`.
5. In **Settings > Environment Variables** add:
   - `ADMIN_TOKEN` a long random value (this is the password for `/admin`)
   - `NEXT_PUBLIC_SITE_URL` e.g. `https://247droptaxi.com`
   - `NEXT_PUBLIC_SUPPORT_EMAIL` and `NEXT_PUBLIC_BUSINESS_ADDRESS`
   - `GOOGLE_MAPS_API_KEY` (optional; without it the site uses the city dropdowns)
6. Load the starting data into the Vercel database once, from your own computer:
   ```
   vercel env pull .env.local     # or copy DATABASE_URL into .env.local by hand
   npm run seed
   ```
7. **Deploy** (or redeploy). Add your domain under **Settings > Domains** and set the DNS records Vercel shows at GoDaddy.

## Booking alert emails

Set `RESEND_API_KEY` and `BOOKING_ALERT_EMAIL` (comma separated for several people) and every new booking is emailed to you. Free account at resend.com; without a verified domain Resend only delivers to the email you signed up with, which is fine for owner alerts. Optional `BOOKING_ALERT_FROM` sets the sender once you verify a domain.

## Things to know

- Photos you upload in `/admin` go to Vercel Blob. Vercel limits a request to about 4.5 MB, so the upload limit is 4 MB.
  The photos already in `public/media` ship with the site; removing one of those in the admin only unlinks it.
- The rate limiter keeps its counts in memory per server instance, so it is a soft limit on Vercel. Fine for guarding Google quota, not for security.
- Min km, GST rate, round-trip minimum, package hours and the road-distance factor live in `src/lib/config.ts`.
  The GST, package and Google-search switches and the phone numbers are edited in `/admin`.
- Tolls and permit fees are never in a quoted total (extra, as per actuals).
- Policy and service pages (`src/lib/content.ts`) are placeholders to replace before launch.
- The route-map preview endpoints of the old backend (`/api/route-preview`, `/api/city-route-preview`) were not ported: no page used them.
- Bookings are saved with status PENDING. There is no payment, login or OTP yet.

## Staying within the Neon Free quota

Neon Free includes 100 CU-hours/month. If public pages query Neon on every visit the compute
never scales to zero and the quota runs out, after which Neon returns HTTP 402 and (before
this change) the whole site showed an application error.

- Public pages are ISR (`revalidate = 21600`, 6 hours) and catalogue reads (cities, routes,
  vehicles, images, FAQs) are cached for 6 hours, settings for 1 hour, shared across instances
  via Next's data cache. Admin edits clear the caches; anything missed appears within the TTL.
- If Neon cannot be read, public pages serve the bundled `data/*.json` snapshot plus the
  fallback phone/WhatsApp numbers, retrying the database after 15 minutes. Bookings still send
  office/customer notifications even if saving to the database fails.
- Public reads never write. Bundled photos are only inserted by the seed/admin setup.
- Review any cron schedules in the Vercel dashboard (Project > Settings > Cron Jobs / Schedules):
  there are no cron endpoints in this codebase, so schedules named e.g. cleanup, daily-digest,
  trial-reminder or sitemap-refresh either hit public pages or are leftovers. Disable anything
  that regularly hits database-backed URLs; the sitemap no longer needs refreshing by cron.
- Keep Neon compute at the smallest size with scale-to-zero on, and delete unused preview
  branches, to stretch the Free quota. Upgrading Neon remains the fix if traffic outgrows it.
