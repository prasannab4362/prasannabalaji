"use client";

import React, { useEffect, useRef } from 'react';
import styles from './ExperienceTimeline.module.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Calendar, MapPin, Code, Cpu, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "AI / ML Engineer",
    company: "Creative Bees",
    location: "Coimbatore, Tamil Nadu, India",
    date: "Sept 2026 – Present",
    isCurrent: true,
    badge: "PROMOTED TO AI/ML ENGINEER",
    icon: <Brain size={20} className={styles.roleIcon} />,
    responsibilities: [
      "Promoted to lead production AI initiatives: architecting autonomous Agentic AI loops using LangChain and LangGraph for dynamic planning and multi-tool orchestration.",
      "Developing high-throughput multimodal Vision-Language (VLM) pipelines (Qwen3, FireRedOCR) for unstructured document intelligence and zero-shot entity extraction.",
      "Engineering and serving containerized Deep Learning inference microservices with FastAPI and Docker, achieving sub-200ms latency for production workloads.",
      "Designing vector search retrieval architectures (RAG) powered by FAISS and dense transformer embeddings, boosting context precision and reducing model hallucination."
    ],
    tags: ["Agentic AI", "Vision-Language Models (VLM)", "PyTorch", "LangChain", "LangGraph", "FastAPI", "Docker", "RAG Systems", "FAISS"]
  },
  {
    role: "Python Developer",
    company: "Creative Bees",
    location: "Coimbatore, Tamil Nadu, India",
    date: "Aug 2025 – Aug 2026",
    duration: "1 Year",
    icon: <Code size={20} className={styles.roleIcon} />,
    responsibilities: [
      "Built and scaled core Python backend microservices, RESTful APIs, and asynchronous message workers for business software applications.",
      "Engineered automated data ingestion and preprocessing pipelines, ensuring 99.9% uptime and reliable integration across disparate data sources.",
      "Integrated machine learning prototypes and OCR services into customer-facing web and mobile applications, laying the groundwork for full-scale AI adoption.",
      "Conducted code reviews, unit testing, and Docker containerization to streamline CI/CD deployment cycles."
    ],
    tags: ["Python", "FastAPI", "Microservices", "REST APIs", "Docker", "PostgreSQL", "Data Pipelines", "Backend Architecture"]
  },
  {
    role: "Robotics Engineer",
    company: "Robomatic",
    location: "Coimbatore, Tamil Nadu, India",
    date: "Jun 2023 – Jul 2025",
    duration: "2 Years",
    icon: <Cpu size={20} className={styles.roleIcon} />,
    responsibilities: [
      "Served 2 years engineering embedded robotics control systems, sensor interfacing, and hardware-software communication protocols.",
      "Trained and mentored 150+ students and technical professionals in Python fundamentals, software testing, quality assurance, and applied engineering.",
      "Conducted extensive hands-on technical workshops covering machine learning concepts, computer vision fundamentals, and sensor automation pipelines.",
      "Maintained lab hardware testbenches, automated test suites, and guided learners from theoretical algorithms to functional, working physical prototypes."
    ],
    tags: ["Robotics Systems", "Embedded Systems", "Sensors", "Python", "Software Testing", "Quality Assurance", "Technical Mentorship"]
  }
];

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineProgressRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // 1. Line draw animation on scroll
    gsap.fromTo(lineProgressRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: `.${styles.timeline}`,
          start: "top 30%",
          end: "bottom 70%",
          scrub: true
        }
      }
    );

    // 2. Fade/Slide in each timeline card and activate dot on scroll
    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      const card = item.querySelector('.' + styles.timelineCard);
      const dot = item.querySelector('.' + styles.timelineDot);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 75%",
        }
      });

      tl.fromTo(dot,
        { scale: 0, backgroundColor: "rgba(0, 240, 255, 0.1)", borderColor: "rgba(255, 255, 255, 0.1)" },
        { scale: 1, backgroundColor: "#00f0ff", borderColor: "#00f0ff", duration: 0.4, ease: "back.out(1.8)" }
      );

      tl.fromTo(card,
        { opacity: 0, x: index % 2 === 0 ? -40 : 40 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
        "-=0.25"
      );
    });
  }, []);

  return (
    <section className={styles.container} id="experience" ref={containerRef}>
      <div className={styles.content}>
        
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>CAREER CHRONOLOGY</span>
          <h2 className={styles.title}>Professional Experience</h2>
          <p className={styles.subtitle}>
            A 3-stage evolution: 2 years in robotics engineering, 1 year in production Python backend systems, and promoted to AI/ML Engineer in September 2026.
          </p>
        </div>

        {/* Timeline Container */}
        <div className={styles.timeline}>
          <div className={styles.timelineLineTrack} aria-hidden="true"></div>
          <div className={styles.timelineLineProgress} ref={lineProgressRef} aria-hidden="true"></div>

          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
              ref={(el) => { if (el) itemsRef.current[index] = el; }}
            >
              <div className={styles.timelineDot} aria-hidden="true"></div>

              <article className={`${styles.timelineCard} ${exp.isCurrent ? styles.timelineCardActive : ''}`}>
                <div className={styles.cardHeader}>
                  {exp.badge && (
                    <span className={styles.badgePromotion}>
                      <Award size={13} />
                      {exp.badge}
                    </span>
                  )}

                  <div className={styles.roleInfo}>
                    {exp.icon}
                    <h3 className={styles.role}>{exp.role}</h3>
                  </div>

                  <div className={styles.metaInfo}>
                    <span className={styles.companyName}>{exp.company}</span>
                    <div className={styles.metaRow}>
                      <span className={styles.metaItem}>
                        <Calendar size={13} />
                        {exp.date} {exp.duration ? `(${exp.duration})` : ''}
                      </span>
                      <span className={styles.metaItem}>
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className={styles.responsibilities}>
                  {exp.responsibilities.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>

                <div className={styles.tagsContainer}>
                  {exp.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
