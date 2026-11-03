"use client";

import React, { useState } from 'react';
import styles from './FeaturedProjects.module.css';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectFilters as filters } from '@/lib/site';

const countFor = (id: string) =>
  id === "all" ? projects.length : projects.filter(p => p.categories.includes(id)).length;

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal"><b>04</b> — Selected work</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              Models &amp; systems, <em>shipped.</em>
            </h2>
            <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
              RAG assistants that turn chats into leads, an AI editor that turns raw footage into
              YouTube Shorts, open-source image editing, autonomous agents and vision models — each
              measured by what it does in production.
            </p>
          </div>
        </div>

        <div className={`${styles.filters} reveal`} role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button
              key={f.id}
              className={`${styles.filter} ${activeFilter === f.id ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(f.id)}
              aria-pressed={activeFilter === f.id}
            >
              {f.name}
              <span className={styles.count}>{countFor(f.id)}</span>
            </button>
          ))}
        </div>

        <div className={styles.grid} key={activeFilter}>
          {filtered.map((proj, idx) => {
            const Icon = proj.icon;
            const num = projects.indexOf(proj) + 1;
            return (
              <a
                key={proj.title}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
                style={{ animationDelay: `${idx * 70}ms` }}
                aria-label={`${proj.title} — ${proj.subtitle} (opens GitHub)`}
              >
                <div className={styles.cardTop}>
                  <span className={styles.num}>P/{String(num).padStart(2, '0')}</span>
                  <span className={styles.arch}>{proj.arch}</span>
                  <span className={styles.arrow}><ArrowUpRight size={18} /></span>
                </div>

                <div className={styles.metricBlock}>
                  <Icon size={22} strokeWidth={1.5} className={styles.icon} />
                  <span className={styles.metric}>{proj.metric}</span>
                  <span className={styles.metricLabel}>{proj.metricLabel}</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.title}>
                    {proj.title}
                    <span className={styles.subtitle}> — {proj.subtitle}</span>
                  </h3>
                  <p className={styles.desc}>{proj.desc}</p>
                  <ul className={styles.tags}>
                    {proj.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
