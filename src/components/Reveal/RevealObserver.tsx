"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Watches every `.reveal` element and adds `.is-in` when it scrolls into view.
 * Elements are only hidden when `<html>` has the `js` class (set by an inline
 * script before first paint), so content stays visible if JS never runs.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el));
    };
    observeAll();

    // Pick up elements rendered after mount (e.g. streamed server components)
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
