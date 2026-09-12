import React from 'react';
import styles from './GithubSection.module.css';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

const fallbackRepos: Repo[] = [
  {
    id: 1,
    name: "Nami_agent",
    description: "Autonomous multi-agent workflow engine orchestrating cognitive planning, dynamic tool-calling, and calendar actions with LangChain & LangGraph.",
    html_url: "https://github.com/prasannab4362/Nami_agent",
    stargazers_count: 5,
    language: "Python",
    pushed_at: new Date().toISOString()
  },
  {
    id: 2,
    name: "Real_Time_Face_Anti-spoofing_Detection",
    description: "Deep CNN model combined with OpenCV for real-time biometric liveness detection and facial spoof attack prevention.",
    html_url: "https://github.com/prasannab4362/Real_Time_Face_Anti-spoofing_Detection",
    stargazers_count: 4,
    language: "Python",
    pushed_at: new Date().toISOString()
  },
  {
    id: 3,
    name: "EduPDF-Chatbot-Ask-Your-Lesson",
    description: "Retrieval-Augmented Generation (RAG) assistant querying multi-page PDF documents via FAISS vector indexing and Gemini API.",
    html_url: "https://github.com/prasannab4362/EduPDF-Chatbot-Ask-Your-Lesson",
    stargazers_count: 3,
    language: "Python",
    pushed_at: new Date().toISOString()
  },
  {
    id: 4,
    name: "Car_front_Side_Detection",
    description: "Computer vision and vehicle orientation classification pipeline with OpenCV and YOLO deep learning detectors.",
    html_url: "https://github.com/prasannab4362/Car_front_Side_Detection",
    stargazers_count: 3,
    language: "Python",
    pushed_at: new Date().toISOString()
  },
  {
    id: 5,
    name: "prasannabalaji",
    description: "AI/ML Engineer portfolio platform engineered with Next.js, WebGL/Canvas neural network layers, and modern glassmorphism.",
    html_url: "https://github.com/prasannab4362/prasannabalaji",
    stargazers_count: 2,
    language: "TypeScript",
    pushed_at: new Date().toISOString()
  }
];

export default async function GithubSection() {
  let repos: Repo[] = fallbackRepos;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 2-second max timeout

    const res = await fetch('https://api.github.com/users/prasannab4362/repos?sort=pushed&per_page=15', {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: {
        'User-Agent': 'Portfolio-AIML-App'
      }
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const allRepos: Repo[] = await res.json();
      if (Array.isArray(allRepos) && allRepos.length > 0) {
        repos = allRepos.slice(0, 6);
      }
    }
  } catch {
    // Instant fallback ensures zero latency / freeze on SSR
    repos = fallbackRepos;
  }

  return (
    <section className={styles.container} id="github-section">
      <div className={styles.content}>
        
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline} style={{ color: 'var(--primary-accent)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>OPEN SOURCE</span>
          <h2 className={styles.title}>GitHub & AI Repositories</h2>
          <p className={styles.subtitle}>Open source machine learning architectures, agentic pipelines, and code repositories.</p>
        </div>
 
        {/* GitHub Streaks Banner */}
        <div className={styles.streakContainer}>
          <h3 className={styles.sectionHeading}>Engineering Activity</h3>
          <div className={styles.streakWrapper}>
            <img 
              src="https://github-readme-streak-stats.herokuapp.com/?user=prasannab4362&theme=radical&hide_border=true&background=0d1117" 
              alt="Prasanna B GitHub Contribution Streak Stats" 
              className={styles.streakImage}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
 
        {/* Repositories Grid */}
        <div className={styles.reposContainer}>
          <h3 className={styles.sectionHeading}>Featured AI Repositories</h3>
          <div className={styles.grid}>
            {repos.map((repo) => (
              <a 
                key={repo.id} 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.card}
              >
                <div className={styles.cardHeader}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.repoIcon}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                  <h4 className={styles.repoName}>{repo.name}</h4>
                </div>
                
                <p className={styles.repoDesc}>
                  {repo.description || 'Machine learning and artificial intelligence project repository.'}
                </p>
                
                <div className={styles.cardFooter}>
                  {repo.language && (
                    <span className={styles.language}>
                      <span className={styles.langDot}></span>
                      {repo.language}
                    </span>
                  )}
                  <span className={styles.stars}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {repo.stargazers_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
