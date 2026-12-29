'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type ConnectionInfo = { saveData?: boolean; effectiveType?: string };

/**
 * After the first paint, quietly download this page's lazy images in the background
 * (nearest to the viewport first, low priority, a few at a time) so they are already
 * in the browser cache when the visitor scrolls to them, instead of popping in.
 *
 * Above-the-fold images are not handled here: they use priority/eager in their own
 * components and always win the bandwidth. This only fills idle capacity, and it
 * stands down entirely on Data Saver / 2G connections, where native lazy loading
 * (download on scroll) is kinder to the visitor's data.
 */
export function ImagePrefetcher() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
    if (connection?.saveData || connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g') return;

    let cancelled = false;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (cancelled) return;
      const seen = new Set<string>();
      const queue = [...document.images]
        .filter((img) => img.loading === 'lazy' && !img.complete)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        })
        .filter((img) => {
          const key = img.srcset || img.src;
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      if (!queue.length) return;

      const concurrency = connection?.effectiveType === '3g' ? 3 : 6;
      let next = 0;
      const worker = async () => {
        while (!cancelled && next < queue.length) {
          if (document.hidden) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            continue;
          }
          const source = queue[next++];
          if (source.complete) continue; // native lazy loading beat us to it
          await new Promise<void>((resolve) => {
            const img = new Image();
            img.decoding = 'async';
            (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'low';
            img.onload = () => resolve();
            img.onerror = () => resolve();
            if (source.sizes) img.sizes = source.sizes;
            if (source.srcset) img.srcset = source.srcset;
            img.src = source.src;
          });
        }
      };
      for (let i = 0; i < Math.min(concurrency, queue.length); i++) void worker();
    };

    // Give the hero/LCP image and booking form a head start, then fill idle time.
    let scheduled = false;
    const schedule = () => {
      if (scheduled || cancelled) return;
      scheduled = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(start, { timeout: 2000 });
        } else {
          start();
        }
      }, 800);
    };
    if (document.readyState === 'complete') schedule();
    else {
      window.addEventListener('load', schedule, { once: true });
      timer = setTimeout(schedule, 2500); // do not wait forever on a slow load event
    }

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      if (idleId !== undefined && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      window.removeEventListener('load', schedule);
    };
  }, [pathname]);

  return null;
}
