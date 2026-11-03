"use client";

import React, { useState } from 'react';

/** Third-party streak card; swaps to a plain link if the service is down. */
export default function StreakImage({ src, className }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a
        href="https://github.com/prasannab4362"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', padding: '28px 4px', color: 'var(--muted)', fontSize: '0.95rem' }}
      >
        View live contribution activity on GitHub →
      </a>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Prasanna B GitHub contribution streak statistics"
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
