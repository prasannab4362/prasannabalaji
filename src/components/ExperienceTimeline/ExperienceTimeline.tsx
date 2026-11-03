import React from 'react';
import styles from './ExperienceTimeline.module.css';
import { MapPin } from 'lucide-react';

const experiences = [
  {
    role: "AI / ML Engineer",
    company: "Creative Bees",
    location: "Coimbatore, Tamil Nadu, India",
    date: "Sept 2026 – Present",
    duration: "Current",
    isCurrent: true,
    badge: "Promoted",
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
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal"><b>03</b> — Experience</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              Three roles, <em>one direction.</em>
            </h2>
            <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
              Two years in robotics engineering, one year in production Python backend systems, and
              promoted to AI/ML Engineer in September 2026.
            </p>
          </div>
        </div>

        <ol className={styles.list}>
          {experiences.map((exp, i) => (
            <li key={exp.role} className={`${styles.item} ${exp.isCurrent ? styles.current : ''} reveal`}>
              <div className={styles.when}>
                <span className={styles.date}>{exp.date}</span>
                <span className={styles.duration}>
                  {exp.isCurrent && <span className="status-dot" />}
                  {exp.duration}
                </span>
              </div>

              <div className={styles.who}>
                <span className={styles.num}>0{experiences.length - i}</span>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.company}>
                  {exp.company}
                  {exp.badge && <span className={styles.badge}>{exp.badge}</span>}
                </p>
                <p className={styles.location}><MapPin size={13} /> {exp.location}</p>
              </div>

              <div className={styles.what}>
                <ul className={styles.duties}>
                  {exp.responsibilities.map((task) => <li key={task}>{task}</li>)}
                </ul>
                <ul className={styles.tags}>
                  {exp.tags.map((tag) => <li key={tag} className="chip">{tag}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
