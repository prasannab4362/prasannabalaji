import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

const pages = [
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Teaching", href: "/teaching" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  { name: "GitHub", href: "https://github.com/prasannab4362" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/prasanna-balaji18/" },
  { name: "Email", href: "mailto:prasannamb4362@gmail.com" },
  { name: "Phone", href: "tel:+918610318934" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <p className={styles.note}>
            AI / ML Engineer building agentic systems, vision-language models and production deep
            learning — and teaching robotics &amp; AI every Sunday. <span>Coimbatore, India.</span>
          </p>

          <nav className={styles.col} aria-label="Footer pages">
            <span className={styles.colTitle}>Index</span>
            {pages.map((p) => <Link key={p.name} href={p.href}>{p.name}</Link>)}
          </nav>

          <nav className={styles.col} aria-label="Social links">
            <span className={styles.colTitle}>Elsewhere</span>
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {s.name}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.wordmark} aria-hidden="true">
          Prasanna<span>B.</span>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Prasanna B. All rights reserved.</span>
          <span className={styles.build}>Designed &amp; engineered in Next.js</span>
          <a href="#top" className={styles.toTop}>
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
