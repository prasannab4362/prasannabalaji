"use client";

import React, { useEffect, useRef } from 'react';
import styles from './SkillsMarquee.module.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const aiSkillsMarquee = [
  "PyTorch", "TensorFlow", "Agentic AI", "LangChain", "LangGraph", 
  "VLM", "OpenCV", "YOLOv8", "RAG Systems", "FAISS", "Hugging Face", 
  "Transformers", "FastAPI", "Docker", "Stable Diffusion", "CUDA", 
  "Scikit-learn", "Whisper AI", "ONNX", "Vector DBs", "Qwen", "Gemini API"
];

const categories = [
  {
    title: "Deep Learning & Core ML",
    description: "Neural architecture design, mathematical optimization, and predictive modeling.",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "CUDA", "Keras", "ONNX", "NumPy", "Pandas"]
  },
  {
    title: "Generative AI & Agentic Systems",
    description: "Autonomous reasoning loops, multi-agent swarms, and retrieval-augmented systems.",
    skills: ["LangChain", "LangGraph", "Agentic AI", "RAG Pipelines", "FAISS", "Vector DBs", "Gemini API", "Qwen", "Prompt Engineering"]
  },
  {
    title: "Computer Vision & Multimodal VLM",
    description: "Visual perception, spatial segmentation, document understanding, and audio synthesis.",
    skills: ["OpenCV", "Vision-Language Models (VLM)", "YOLOv8", "FireRedOCR", "CNNs", "Face Anti-Spoofing", "Stable Diffusion", "Whisper AI"]
  },
  {
    title: "MLOps, Data Pipelines & Serving",
    description: "Production packaging, low-latency model inference, and containerized deployment.",
    skills: ["FastAPI", "Docker", "Hugging Face", "Model Quantization", "Streamlit", "Git", "Jupyter", "Model Serving", "Python"]
  }
];

export default function SkillsMarquee() {
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered entrance animation for cards
    gsap.fromTo(cardsRef.current,
      { 
        opacity: 0, 
        y: 50, 
        rotateX: 8,
        transformPerspective: 1000
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.categories}`,
          start: "top 85%",
        }
      }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    const angleX = (yc - y) / 12; 
    const angleY = (x - xc) / 12; 

    gsap.to(card, {
      rotateX: angleX,
      rotateY: angleY,
      scale: 1.025,
      boxShadow: "0 20px 40px rgba(168, 85, 247, 0.18)",
      borderColor: "rgba(168, 85, 247, 0.45)",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
      borderColor: "rgba(168, 85, 247, 0.1)",
      duration: 0.5,
      ease: "power3.out"
    });
  };

  return (
    <section className={styles.container} id="skills" ref={containerRef}>
      
      <div className={`${styles.header} skills-header`}>
        <span className={styles.tagline}>AI / ML TECHNICAL ARSENAL</span>
        <h2 className={styles.title}>Frameworks & Tooling</h2>
        <p className={styles.subtitle}>
          Architecting from multi-modal vision-language models and deep neural networks to production-grade agentic AI systems.
        </p>
      </div>

      {/* Infinite Marquee with glowing AI tech */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {[...aiSkillsMarquee, ...aiSkillsMarquee].map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>
      </div>

      {/* Categorized 3D Tilt Grid */}
      <div className={styles.categories}>
        {categories.map((cat, i) => (
          <div 
            key={i} 
            ref={(el) => { if (el) cardsRef.current[i] = el; }}
            className={styles.category}
            onMouseMove={(e) => handleMouseMove(e, i)}
            onMouseLeave={() => handleMouseLeave(i)}
          >
            <div className={styles.cardHeader}>
              <h3 className={styles.catTitle}>{cat.title}</h3>
              <p className={styles.catDesc}>{cat.description}</p>
            </div>
            
            <div className={styles.tags}>
              {cat.skills.map((skill, j) => (
                <span key={j} className={styles.tag}>
                  <span className={styles.tagDot}></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
