import React from 'react';
import styles from './ContactSection.module.css';
import { ArrowUpRight, MapPin } from 'lucide-react';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import { whatsappLink, GITHUB_URL, LINKEDIN_URL } from '@/lib/site';

export default function ContactSection() {
  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <span className="eyebrow reveal"><b>07</b> — Contact</span>

        <h2 className={`${styles.headline} reveal`} style={{ ['--d' as string]: '80ms' }}>
          Let&apos;s build something <em>intelligent.</em>
        </h2>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.cta} reveal`}
          style={{ ['--d' as string]: '160ms' }}
          aria-label="Chat with Prasanna on WhatsApp"
        >
          <span className={styles.ctaIcon}><WhatsAppIcon size={34} /></span>
          <span className={styles.ctaText}>
            Chat on WhatsApp
            <small>Projects, roles, collaborations or Sunday classes — tap to message me.</small>
          </span>
          <span className={styles.ctaArrow}><ArrowUpRight size={28} strokeWidth={1.5} /></span>
        </a>

        <div className={styles.grid}>
          <p className={`${styles.blurb} reveal`}>
            Have a project, job opening, or collaboration in mind? Send a message and let&apos;s turn
            agentic AI concepts into production realities.
          </p>

          <ul className={styles.channels}>
            <li className="reveal" style={{ ['--d' as string]: '60ms' }}>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                <span className={styles.chLabel}>GitHub</span>
                <span className={styles.chValue}>prasannab4362</span>
                <ArrowUpRight size={18} className={styles.chArrow} />
              </a>
            </li>
            <li className="reveal" style={{ ['--d' as string]: '120ms' }}>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                <span className={styles.chLabel}>LinkedIn</span>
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
        </div>
      </div>
    </section>
  );
}
