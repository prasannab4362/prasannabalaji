"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import styles from './HeroSection.module.css';
import CinematicLayer from '../CinematicLayer/CinematicLayer';

const roles = [
  "AI / ML Engineer",
  "Agentic AI Architect",
  "Multimodal VLM Specialist",
  "Deep Learning Engineer",
];

const stats = [
  { num: "3+", unit: "yrs", label: "Engineering, robotics → AI" },
  { num: "<200", unit: "ms", label: "Production inference latency" },
  { num: "99.2", unit: "%", label: "Face liveness accuracy" },
  { num: "150+", unit: "", label: "Students & engineers mentored" },
];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.glow} />
        <CinematicLayer />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Top meta row */}
        <div className={`${styles.metaRow} ${styles.fadeUp}`} style={{ animationDelay: '0.1s' }}>
          <span className="eyebrow">Portfolio <b>— 2026</b></span>
          <span className={styles.metaMid}>Coimbatore, IN · 11.01° N, 76.95° E</span>
          <span className={styles.available}>
            <span className="status-dot" />
            Open to opportunities
          </span>
        </div>

        {/* Wordmark */}
        <h1 className={styles.wordmark}>
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ animationDelay: '0.15s' }}>Prasanna</span>
          </span>
          <span className={`${styles.line} ${styles.line2}`}>
            <span className={styles.lineInner} style={{ animationDelay: '0.28s' }}>
              B<span className={styles.dot}>.</span>
            </span>
            <span className={styles.roleWrap} aria-live="polite">
              <span key={roleIdx} className={styles.role}>{roles[roleIdx]}</span>
            </span>
          </span>
        </h1>

        {/* Lower grid */}
        <div className={styles.lower}>
          <p className={`${styles.intro} ${styles.fadeUp}`} style={{ animationDelay: '0.55s' }}>
            I build <strong>RAG assistants</strong>, <strong>AI video &amp; image editors</strong> and
            autonomous agents that run in production — and every Sunday I teach
            <strong> robotics &amp; AI</strong> to students from Class 2 upward.
          </p>

          <div className={`${styles.now} ${styles.fadeUp}`} style={{ animationDelay: '0.65s' }}>
            <span className={styles.nowLabel}>Currently</span>
            <span className={styles.nowRole}>AI / ML Engineer</span>
            <span className={styles.nowCo}>Creative Bees · since Sept 2026</span>
            <span className={styles.nowPath}>
              Robotics Eng. <i>→</i> Python Dev. <i>→</i> <em>AI / ML</em>
            </span>
          </div>

          <div className={`${styles.ctas} ${styles.fadeUp}`} style={{ animationDelay: '0.75s' }}>
            <Link href="/projects" className="btn btn-primary">
              View selected work <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <dl className={`${styles.stats} ${styles.fadeUp}`} style={{ animationDelay: '0.9s' }}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statNum}>
                {s.num}<span>{s.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <a href="#about" className={styles.scrollCue} aria-label="Scroll to about section">
          <ArrowDown size={14} />
          Scroll
        </a>
      </div>
    </section>
  );
}
