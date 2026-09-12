"use client";

import React, { useState } from 'react';
import styles from './FeaturedProjects.module.css';
import { 
  Bot, Image as ImageIcon, FileText, Scale, 
  ShieldCheck, ArrowUpRight, Mic, Zap
} from 'lucide-react';

const projects = [
  {
    title: "Nami Agent — Autonomous Multi-Agent Loop",
    arch: "LangGraph • LangChain • Cognitive Loops",
    metric: "Sub-1.2s Multi-Step Planning",
    desc: "Autonomous workflow engine with dynamic tool-calling, calendar orchestration, and self-correcting agent execution loops.",
    tags: ["Agentic AI", "LangGraph", "LangChain", "Python"],
    categories: ["agentic-ai", "llm"],
    icon: <Bot size={24} />,
    link: "https://github.com/prasannab4362/Nami_agent"
  },
  {
    title: "Buzz Card — Multimodal VLM Document Parser",
    arch: "Qwen3 • FireRedOCR • Vision-Language",
    metric: "280ms Structured JSON Extraction",
    desc: "Vision-Language pipeline extracting business cards and unstructured documents into CRM entities zero-shot.",
    tags: ["VLM", "Qwen3", "FireRedOCR", "Computer Vision"],
    categories: ["vlm", "computer-vision"],
    icon: <FileText size={24} />,
    link: "https://github.com/prasannab4362"
  },
  {
    title: "Real-Time Face Anti-Spoofing & Liveness",
    arch: "Deep CNN • OpenCV • Biometrics",
    metric: "99.2% Anti-Spoof Accuracy",
    desc: "Production biometric security model distinguishing live human faces from 2D photos, masks, and screen replays in real time.",
    tags: ["TensorFlow", "CNN", "OpenCV", "Biometrics"],
    categories: ["computer-vision", "deep-learning"],
    icon: <ShieldCheck size={24} />,
    link: "https://github.com/prasannab4362/Real_Time_Face_Anti-spoofing_Detection"
  },
  {
    title: "Diffusion Vehicle Studio & Inpainting",
    arch: "Stable Diffusion • ControlNet • YOLOv8",
    metric: "3.5s Photorealistic Inpainting",
    desc: "Generative AI pipeline combining YOLOv8 segmentation with ControlNet to generate studio-grade vehicle visual presentations.",
    tags: ["Stable Diffusion", "ControlNet", "YOLOv8", "Inpainting"],
    categories: ["genai", "computer-vision"],
    icon: <ImageIcon size={24} />,
    link: "https://github.com/prasannab4362/Car_front_Side_Detection"
  },
  {
    title: "Autonomous Legal AI & RAG Engine",
    arch: "FAISS • Dense Embeddings • Gemini 1.5",
    metric: "Grounded Citation Retrieval",
    desc: "Legal intelligence platform indexing Constitution & IPC legal documents with dense vector search for zero-hallucination answers.",
    tags: ["RAG Systems", "FAISS", "LangChain", "Vector DB"],
    categories: ["llm", "genai"],
    icon: <Scale size={24} />,
    link: "https://github.com/prasannab4362"
  },
  {
    title: "Neural Voice Cloning & Speech Synthesis",
    arch: "Neural Vocoder • Speaker Conditioning",
    metric: "Zero-Shot Voice Prosody",
    desc: "Deep audio synthesis pipeline implementing speaker embeddings and neural vocoders for natural conversational speech.",
    tags: ["Audio ML", "TTS", "Neural Voice", "PyTorch"],
    categories: ["genai", "deep-learning"],
    icon: <Mic size={24} />,
    link: "https://github.com/prasannab4362"
  }
];

const filters = [
  { id: "all", name: "All Models" },
  { id: "agentic-ai", name: "Agentic AI" },
  { id: "vlm", name: "Multimodal VLM" },
  { id: "computer-vision", name: "Computer Vision" },
  { id: "genai", name: "Generative AI" },
  { id: "llm", name: "LLMs & RAG" },
  { id: "deep-learning", name: "Deep Learning" }
];

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section className={styles.container} id="projects">
      <div className={styles.content}>
        
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>DEPLOYED INTELLIGENCE</span>
          <h2 className={styles.title}>Featured AI / ML Models & Systems</h2>
          <p className={styles.subtitle}>
            Production-grade autonomous agents, multimodal vision-language models, and deep learning pipelines.
          </p>
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar} role="group" aria-label="Project Categories Filter">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`${styles.filterBtn} ${activeFilter === filter.id ? styles.activeFilter : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((proj, idx) => (
            <a 
              key={idx} 
              href={proj.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.projectCard}
            >
              <div>
                <div className={styles.cardHeader}>
                  <div className={styles.iconBox}>
                    {proj.icon}
                  </div>
                  <span className={styles.cardArrow}>
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.3rem' }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'var(--primary-accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {proj.arch}
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'var(--emerald-accent)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
                      {proj.metric}
                    </span>
                  </div>

                  <h3 className={styles.projectTitle}>{proj.title}</h3>
                  <p className={styles.projectDesc}>{proj.desc}</p>
                </div>
              </div>

              <div className={styles.tags}>
                {proj.tags.map((tag, tIdx) => (
                  <span key={tIdx} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
