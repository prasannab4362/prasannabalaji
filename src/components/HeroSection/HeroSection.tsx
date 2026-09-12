"use client";

import React, { useEffect, useRef, useState } from 'react';
import styles from './HeroSection.module.css';
import gsap from 'gsap';
import Link from 'next/link';
import CinematicLayer from '../CinematicLayer/CinematicLayer';
import { Terminal, Activity, ArrowRight, Cpu, Zap, Layers, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  const [roleText, setRoleText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(85);

  const words = [
    "AI / ML Engineer",
    "Agentic AI Architect",
    "Multimodal VLM Specialist",
    "Deep Learning Engineer"
  ];

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(leftColRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
    tl.fromTo(hudRef.current,
      { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.2)" },
      "-=0.5"
    );
  }, []);

  useEffect(() => {
    const handleType = () => {
      const currentWord = words[wordIndex];
      if (!isDeleting) {
        setRoleText(currentWord.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        setTypeSpeed(80);

        if (charIndex + 1 === currentWord.length) {
          setTypeSpeed(1800);
          setIsDeleting(true);
        }
      } else {
        setRoleText(currentWord.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        setTypeSpeed(40);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setWordIndex(prev => (prev + 1) % words.length);
          setTypeSpeed(350);
        }
      }
    };

    const timer = setTimeout(handleType, typeSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, typeSpeed]);

  return (
    <section className={styles.container} ref={containerRef} id="home">
      <div className={styles.webglLayer}>
        <CinematicLayer />
      </div>

      <div className={styles.vignette}></div>

      <div className={styles.heroContentWrapper}>
        
        {/* Left Column: Identity & Actions */}
        <div className={styles.identityCol} ref={leftColRef}>
          <div className={styles.promotedBadge}>
            <span className={styles.pulseDot}></span>
            PROMOTED TO AI/ML ENGINEER • SEPT 2026 – PRESENT
          </div>

          <h1 className={styles.name}>
            <span className={styles.firstName}>PRASANNA</span>
            <span className={styles.lastName}>B</span>
          </h1>

          <div className={styles.typewriterContainer}>
            <span className={styles.typewriterText}>{roleText}</span>
            <span className={styles.typewriterCursor}></span>
          </div>

          <p className={styles.subtitle}>
            Promoted to <strong>AI/ML Engineer at Creative Bees</strong> (Sept 2026 – Present) following 
            1 year as <strong>Python Developer</strong> and a 2-year foundation in <strong>Robotics Engineering</strong>. 
            Architecting autonomous multi-agent loops, multimodal Vision-Language Models, and sub-200ms production deep learning inference.
          </p>

          <div className={styles.specialtyPills}>
            <span className={styles.pill}>Agentic AI</span>
            <span className={styles.pill}>Vision-Language Models</span>
            <span className={styles.pill}>Deep Learning</span>
            <span className={styles.pill}>PyTorch & CUDA</span>
            <span className={styles.pill}>RAG Systems</span>
          </div>

          <div className={styles.ctaGroup}>
            <Link href="/projects" className={styles.primaryBtn}>
              Explore AI Models <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Right Column: Holographic AI Agent Telemetry HUD */}
        <div className={styles.hudCard} ref={hudRef}>
          <div className={styles.hudHeader}>
            <span className={styles.hudTitle}>
              <Terminal size={14} />
              MODEL TELEMETRY HUD
            </span>
            <span className={styles.hudStatus}>
              <Activity size={12} />
              RUNNING
            </span>
          </div>

          <div className={styles.hudBody}>
            <div className={styles.hudRow}>
              <span className={styles.hudLabel}>ACTIVE SYSTEM</span>
              <span className={styles.hudValCyan}>creative-bees/vlm-agent:v2.4</span>
            </div>
            <div className={styles.hudRow}>
              <span className={styles.hudLabel}>INFERENCE LATENCY</span>
              <span className={styles.hudValCyan}>142 ms (FP16 TensorRT)</span>
            </div>
            <div className={styles.hudRow}>
              <span className={styles.hudLabel}>LIVENESS ACCURACY</span>
              <span className={styles.hudVal}>99.2% (Deep CNN)</span>
            </div>
            <div className={styles.hudRow}>
              <span className={styles.hudLabel}>HARDWARE TARGET</span>
              <span className={styles.hudVal}>NVIDIA CUDA Core Cluster</span>
            </div>

            <div className={styles.hudPipelineList}>
              <span style={{ fontSize: '0.68rem', color: 'var(--foreground-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
                PRODUCTION PIPELINES
              </span>
              <div className={styles.pipelineItem}>
                <Cpu size={12} className={styles.pipelineIcon} />
                <span>LangGraph Autonomous Multi-Agent Loop</span>
              </div>
              <div className={styles.pipelineItem}>
                <Zap size={12} className={styles.pipelineIcon} />
                <span>Qwen3 + FireRedOCR Multimodal Extraction</span>
              </div>
              <div className={styles.pipelineItem}>
                <Layers size={12} className={styles.pipelineIcon} />
                <span>FAISS Dense Vector RAG Retrieval Engine</span>
              </div>
            </div>

            <div className={styles.hudMetricsGrid}>
              <div className={styles.hudMetricBox}>
                <span className={styles.metricNum}>3+ Yrs</span>
                <span className={styles.metricTxt}>Engineering</span>
              </div>
              <div className={styles.hudMetricBox}>
                <span className={styles.metricNum}>50+</span>
                <span className={styles.metricTxt}>AI Repositories</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
