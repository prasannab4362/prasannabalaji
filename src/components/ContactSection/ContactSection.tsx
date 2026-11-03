"use client";

import React, { useEffect } from 'react';
import styles from './ContactSection.module.css';
import { ArrowUpRight, Phone, MapPin } from 'lucide-react';

declare global {
  interface Window { LIRenderAll?: () => void }
}

export default function ContactSection() {
  useEffect(() => {
    // Load / re-render the LinkedIn profile badge
    const timer = setTimeout(() => {
      if (window.LIRenderAll) {
        window.LIRenderAll();
        return;
      }
      const id = 'linkedin-profile-script';
      if (!document.getElementById(id)) {
        const script = document.createElement('script');
        script.id = id;
        script.src = 'https://platform.linkedin.com/badges/js/profile.js';
        script.async = true;
        script.defer = true;
        script.onload = () => window.LIRenderAll?.();
        document.body.appendChild(script);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <span className="eyebrow reveal"><b>07</b> — Contact</span>

        <h2 className={`${styles.headline} reveal`} style={{ ['--d' as string]: '80ms' }}>
          Let&apos;s build something <em>intelligent.</em>
        </h2>

        <a
          href="mailto:prasannamb4362@gmail.com"
          className={`${styles.email} reveal`}
          style={{ ['--d' as string]: '160ms' }}
          aria-label="Send an email to prasannamb4362@gmail.com"
        >
          <span className={styles.emailText}>prasannamb4362@gmail.com</span>
          <span className={styles.emailArrow}><ArrowUpRight size={28} strokeWidth={1.5} /></span>
        </a>

        <div className={styles.grid}>
          <div className={`${styles.col} reveal`}>
            <p className={styles.blurb}>
              Have a project, job opening, or collaboration in mind? Reach out and let&apos;s turn
              agentic AI concepts into production realities.
            </p>
          </div>

          <ul className={styles.channels}>
            <li className="reveal" style={{ ['--d' as string]: '60ms' }}>
              <a href="tel:+918610318934" className={styles.channel} aria-label="Call or message +91 8610318934">
                <span className={styles.chLabel}><Phone size={14} /> Phone</span>
                <span className={styles.chValue}>+91 86103 18934</span>
                <ArrowUpRight size={18} className={styles.chArrow} />
              </a>
            </li>
            <li className="reveal" style={{ ['--d' as string]: '120ms' }}>
              <a
                href="https://www.linkedin.com/in/prasanna-balaji18/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channel}
              >
                <span className={styles.chLabel}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
                  LinkedIn
                </span>
                <span className={styles.chValue}>in/prasanna-balaji18</span>
                <ArrowUpRight size={18} className={styles.chArrow} />
              </a>
            </li>
            <li className="reveal" style={{ ['--d' as string]: '180ms' }}>
              <div className={styles.channel}>
                <span className={styles.chLabel}><MapPin size={14} /> Based in</span>
                <span className={styles.chValue}>Coimbatore, India <em>· remote worldwide</em></span>
                <span className="status-dot" />
              </div>
            </li>
          </ul>

          <div className={`${styles.badge} reveal`} style={{ ['--d' as string]: '200ms' }}>
            <div
              className="badge-base LI-profile-badge"
              data-locale="en_US"
              data-size="medium"
              data-theme="dark"
              data-type="VERTICAL"
              data-vanity="prasanna-balaji18"
              data-version="v1"
            >
              <a className="badge-base__link LI-simple-link" href="https://www.linkedin.com/in/prasanna-balaji18/?trk=profile-badge">
                Prasanna B
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
