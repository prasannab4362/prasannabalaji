"use client";

import React, { useState } from 'react';
import styles from './AboutSection.module.css';
import { 
  ArrowRight, Sparkles, Brain, Eye, 
  Layers, Rocket, Clock, ShieldAlert, Cpu, GitBranch
} from 'lucide-react';

const careerStages = [
  {
    step: "01 • ORIGIN",
    role: "Robotics Engineer",
    company: "Robomatic",
    date: "Jun 2023 – Jul 2025 • 2 Yrs",
    bullets: [
      "Engineered embedded systems & sensor control loops.",
      "Conducted software QA, unit testing & testbench automation.",
      "Instructed 150+ engineers in applied Python & robotics."
    ]
  },
  {
    step: "02 • SCALE",
    role: "Python Developer",
    company: "Creative Bees",
    date: "Aug 2025 – Aug 2026 • 1 Yr",
    bullets: [
      "Architected production Python backend microservices & REST APIs.",
      "Built automated data pipelines with 99.9% reliability.",
      "Prototyped initial ML integrations & OCR feature pipelines."
    ]
  },
  {
    step: "03 • CURRENT",
    role: "AI / ML Engineer",
    company: "Creative Bees",
    date: "Sept 2026 – Present • Promoted",
    badge: "PROMOTED",
    active: true,
    bullets: [
      "Leading autonomous Agentic AI loops (LangChain & LangGraph).",
      "Building multimodal Vision-Language (VLM) document models.",
      "Serving production deep learning models with sub-200ms latency."
    ]
  }
];

const pillars = [
  {
    icon: <Brain size={20} />,
    title: "Generative AI & LLMs",
    desc: "Domain-specific chatbots, RAG pipelines, and dense FAISS vector embeddings."
  },
  {
    icon: <Eye size={20} />,
    title: "Multimodal VLM & CV",
    desc: "Qwen3 + FireRedOCR document parsing and deep CNN anti-spoofing liveness detection."
  },
  {
    icon: <Layers size={20} />,
    title: "Deep Learning Core",
    desc: "PyTorch & TensorFlow model training, custom loss architectures, and CUDA acceleration."
  },
  {
    icon: <Rocket size={20} />,
    title: "MLOps & Fast Inference",
    desc: "FastAPI microservices, Docker containerization, TensorRT optimization, and API orchestration."
  }
];

const benchmarkTabs = [
  {
    title: "Task Automation",
    legacy: { time: "2 hrs / day", desc: "Fragile regex scripts & manual cross-app copy-pasting." },
    ai: { time: "1.2 sec", desc: "Nami Autonomous Agent cognitive loop plans & calls tools zero-shot." }
  },
  {
    title: "Document Parsing",
    legacy: { time: "4 mins / doc", desc: "Brittle OCR failing on skewed angles & varied typography." },
    ai: { time: "280 ms", desc: "Vision-Language Model parses spatial layout into structured JSON." }
  },
  {
    title: "Image Editing",
    legacy: { time: "25 mins / photo", desc: "Manual lasso masking, lighting & shadow retouching." },
    ai: { time: "3.5 sec", desc: "ControlNet + Stable Diffusion generates studio renders at scale." }
  }
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className={styles.container} id="about">
      <div className={styles.content}>
        
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>PROVEN EVOLUTION</span>
          <h2 className={styles.title}>From Robotics to AI/ML Leadership</h2>
          <p className={styles.summary}>
            A dedicated 3-year technical trajectory: 2 years in robotics engineering, 1 year in backend Python systems, promoted to <strong>AI/ML Engineer at Creative Bees</strong> in September 2026.
          </p>
        </div>

        {/* 3-Stage Stepped Circuit Timeline */}
        <div className={styles.journeySection}>
          <h3 className={styles.sectionTitle}>
            <GitBranch size={18} className={styles.titleIcon} />
            Career Progression Stages
          </h3>

          <div className={styles.stepperGrid}>
            {careerStages.map((stage, idx) => (
              <div 
                key={idx} 
                className={`${styles.stepCard} ${stage.active ? styles.stepCardActive : ''}`}
              >
                <div className={styles.stepHeader}>
                  <span className={styles.stepNum}>{stage.step}</span>
                  {stage.badge && (
                    <span className={styles.stepBadge}>{stage.badge}</span>
                  )}
                </div>

                <h4 className={styles.stepRole}>{stage.role}</h4>
                <div className={styles.stepCompanyRow}>
                  <span className={styles.stepCompany}>{stage.company}</span>
                  <span className={styles.stepDate}>{stage.date}</span>
                </div>

                <ul className={styles.stepBullets}>
                  {stage.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Compact AI Pillars */}
        <div>
          <h3 className={styles.sectionTitle} style={{ marginBottom: '1.25rem' }}>
            <Cpu size={18} className={styles.titleIcon} />
            Core AI Competencies
          </h3>

          <div className={styles.pillarsGrid}>
            {pillars.map((pillar, idx) => (
              <div key={idx} className={styles.pillarCard}>
                <div className={styles.pillarIcon}>{pillar.icon}</div>
                <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                <p className={styles.pillarDesc}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive AI Benchmark Playground */}
        <div className={styles.benchmarkCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                Legacy Code vs. Autonomous AI Benchmark
              </h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--foreground-muted)', margin: '3px 0 0 0' }}>
                Compare manual deterministic operations against modern neural agent execution.
              </p>
            </div>

            <div className={styles.tabGroup}>
              {benchmarkTabs.map((tab, idx) => (
                <button
                  key={idx}
                  className={`${styles.tabBtn} ${activeTab === idx ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  {tab.title}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.benchmarkSplit}>
            <div className={styles.benchmarkCol}>
              <span className={styles.colBadge}>
                <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
                Deterministic / Manual
              </span>
              <span className={styles.colTime}>{benchmarkTabs[activeTab].legacy.time}</span>
              <p className={styles.colDesc}>{benchmarkTabs[activeTab].legacy.desc}</p>
            </div>

            <div className={styles.arrowCol}>
              <ArrowRight size={22} />
            </div>

            <div className={styles.benchmarkColAi}>
              <span className={styles.colBadgeAi}>
                <Sparkles size={12} style={{ display: 'inline', marginRight: '4px' }} />
                Neural / Agentic Pipeline
              </span>
              <span className={styles.colTime} style={{ color: 'var(--primary-accent)' }}>
                {benchmarkTabs[activeTab].ai.time}
              </span>
              <p className={styles.colDesc}>{benchmarkTabs[activeTab].ai.desc}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
