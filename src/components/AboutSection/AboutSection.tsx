"use client";

import React, { useState } from 'react';
import styles from './AboutSection.module.css';
import { Brain, Eye, Layers, Rocket } from 'lucide-react';

const careerStages = [
  {
    step: "01",
    phase: "Origin",
    role: "Robotics Engineer",
    company: "Robomatic",
    date: "Jun 2023 – Jul 2025",
    span: "2 yrs",
    bullets: [
      "Engineered embedded systems & sensor control loops.",
      "Conducted software QA, unit testing & testbench automation.",
      "Instructed 150+ engineers in applied Python & robotics."
    ]
  },
  {
    step: "02",
    phase: "Scale",
    role: "Python Developer",
    company: "Creative Bees",
    date: "Aug 2025 – Aug 2026",
    span: "1 yr",
    bullets: [
      "Architected production Python backend microservices & REST APIs.",
      "Built automated data pipelines with 99.9% reliability.",
      "Prototyped initial ML integrations & OCR feature pipelines."
    ]
  },
  {
    step: "03",
    phase: "Current",
    role: "AI / ML Engineer",
    company: "Creative Bees",
    date: "Sept 2026 – Present",
    span: "Promoted",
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
    icon: <Brain size={22} strokeWidth={1.5} />,
    title: "Generative AI & LLMs",
    desc: "RAG chat assistants with built-in lead capture, domain chatbots, and dense FAISS vector retrieval."
  },
  {
    icon: <Eye size={22} strokeWidth={1.5} />,
    title: "Video, Image & Vision AI",
    desc: "AI editing for YouTube Shorts with auto-captions, open-source diffusion image editing, and VLM document parsing."
  },
  {
    icon: <Layers size={22} strokeWidth={1.5} />,
    title: "Deep Learning Core",
    desc: "PyTorch & TensorFlow model training, custom loss architectures, and CUDA acceleration."
  },
  {
    icon: <Rocket size={22} strokeWidth={1.5} />,
    title: "MLOps & Fast Inference",
    desc: "FastAPI microservices, Docker containerization, TensorRT optimization, and API orchestration."
  }
];

// `speedup` = legacy time ÷ AI time (e.g. 7,200 s ÷ 1.2 s ≈ 6,000×).
const benchmarkTabs = [
  {
    title: "Task Automation",
    legacy: { time: "2 hrs / day", desc: "Fragile regex scripts & manual cross-app copy-pasting." },
    ai: { time: "1.2 sec", desc: "Nami Autonomous Agent cognitive loop plans & calls tools zero-shot." },
    speedup: "6,000×"
  },
  {
    title: "Document Parsing",
    legacy: { time: "4 mins / doc", desc: "Brittle OCR failing on skewed angles & varied typography." },
    ai: { time: "280 ms", desc: "Vision-Language Model parses spatial layout into structured JSON." },
    speedup: "850×"
  },
  {
    title: "Image Editing",
    legacy: { time: "25 mins / photo", desc: "Manual lasso masking, lighting & shadow retouching." },
    ai: { time: "3.5 sec", desc: "ControlNet + Stable Diffusion generates studio renders at scale." },
    speedup: "430×"
  }
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = benchmarkTabs[activeTab];

  return (
    <section className="section" id="about">
      <div className="container">

        <div className="section-head">
          <span className="eyebrow reveal"><b>01</b> — About</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              From robotics to <em>applied intelligence.</em>
            </h2>
            <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
              A three-year technical trajectory: two years in robotics engineering, one year building
              backend Python systems, then promoted to <strong>AI/ML Engineer at Creative Bees</strong> in
              September 2026.
            </p>
          </div>
        </div>

        {/* Career ladder */}
        <div className={styles.ladder}>
          {careerStages.map((stage, idx) => (
            <article
              key={stage.step}
              className={`${styles.stage} ${stage.active ? styles.stageActive : ''} reveal`}
              style={{ ['--d' as string]: `${idx * 110}ms` }}
            >
              <div className={styles.stageTop}>
                <span className={styles.stageNum}>{stage.step}</span>
                <span className={styles.stagePhase}>{stage.phase}</span>
                <span className={styles.stageSpan}>{stage.span}</span>
              </div>
              <h3 className={styles.stageRole}>{stage.role}</h3>
              <p className={styles.stageMeta}>
                {stage.company} <span>·</span> {stage.date}
              </p>
              <ul className={styles.stageList}>
                {stage.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <span className={styles.stageBar} aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* Competencies */}
        <div className={styles.subhead}>
          <h3 className={`${styles.subTitle} reveal`}>Core competencies</h3>
          <span className={`${styles.subCount} reveal`}>04 disciplines</span>
        </div>
        <div className={styles.pillars}>
          {pillars.map((p, idx) => (
            <div key={p.title} className={`${styles.pillar} reveal`} style={{ ['--d' as string]: `${idx * 80}ms` }}>
              <span className={styles.pillarIcon}>{p.icon}</span>
              <h4 className={styles.pillarTitle}>{p.title}</h4>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Benchmark */}
        <div className={`${styles.bench} reveal`}>
          <div className={styles.benchHead}>
            <div>
              <span className="eyebrow">Benchmark</span>
              <h3 className={styles.benchTitle}>
                Legacy workflow <span className="serif">vs.</span> autonomous AI
              </h3>
            </div>
            <div className={styles.tabs} role="tablist" aria-label="Benchmark scenarios">
              {benchmarkTabs.map((t, idx) => (
                <button
                  key={t.title}
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={`${styles.tab} ${activeTab === idx ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  {t.title}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.benchBody} key={activeTab}>
            <div className={styles.benchRow}>
              <div className={styles.benchLabel}>
                <span>Deterministic / manual</span>
                <strong>{tab.legacy.time}</strong>
              </div>
              <div className={styles.track}><span className={styles.fillLegacy} /></div>
              <p className={styles.benchDesc}>{tab.legacy.desc}</p>
            </div>

            <div className={styles.benchRow}>
              <div className={styles.benchLabel}>
                <span>Neural / agentic pipeline</span>
                <strong className={styles.aiTime}>{tab.ai.time}</strong>
              </div>
              <div className={styles.track}><span className={styles.fillAi} /></div>
              <p className={styles.benchDesc}>{tab.ai.desc}</p>
            </div>

            <div className={styles.speedup}>
              <span className={styles.speedNum}>{tab.speedup}</span>
              <span className={styles.speedLabel}>faster, end to end</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
