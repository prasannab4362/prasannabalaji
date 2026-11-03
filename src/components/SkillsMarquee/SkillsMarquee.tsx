import React from 'react';
import styles from './SkillsMarquee.module.css';

const marqueeRow = [
  "PyTorch", "Agentic AI", "LangGraph", "Vision-Language Models", "RAG Systems",
  "TensorFlow", "Stable Diffusion", "FastAPI", "CUDA", "YOLOv8", "Hugging Face",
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
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal"><b>02</b> — Capabilities</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              The <em>toolkit</em> behind the models.
            </h2>
            <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
              From multimodal vision-language models and deep neural networks to production-grade
              agentic systems — the frameworks I reach for every day.
            </p>
          </div>
        </div>
      </div>

      {/* Oversized marquee */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1].map((dup) => (
            <div className={styles.group} key={dup}>
              {marqueeRow.map((skill, i) => (
                <span key={skill} className={i % 2 ? styles.outline : styles.solid}>
                  {skill}
                  <span className={styles.sep}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Indexed capability table */}
      <div className="container">
        <div className={styles.table}>
          {categories.map((cat, i) => (
            <div key={cat.title} className={`${styles.row} reveal`} style={{ ['--d' as string]: `${i * 70}ms` }}>
              <span className={styles.idx}>0{i + 1}</span>
              <div className={styles.rowHead}>
                <h3 className={styles.rowTitle}>{cat.title}</h3>
                <p className={styles.rowDesc}>{cat.description}</p>
              </div>
              <ul className={styles.tags}>
                {cat.skills.map((skill) => (
                  <li key={skill} className="chip">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
