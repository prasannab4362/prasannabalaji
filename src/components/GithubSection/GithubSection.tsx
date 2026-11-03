import React from 'react';
import styles from './GithubSection.module.css';
import { ArrowUpRight } from 'lucide-react';
import StreakImage from './StreakImage';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

/**
 * Curated AI/ML repositories, in display order. Live data (stars, language,
 * description) is merged in from the GitHub API when it is reachable; client
 * and web projects on the account are intentionally left out.
 */
const featured: { name: string; desc: string; language: string }[] = [
  { name: "AI_RAG_chatbot", desc: "Retrieval-augmented AI chat assistant that answers from business knowledge and captures leads in the conversation.", language: "Python" },
  { name: "Carvona", desc: "Professional AI tools for automotive image editing, built on open-source generative models.", language: "Python" },
  { name: "Nami_agent", desc: "Autonomous AI calendar agent orchestrating planning and tool-calling with LangChain & LangGraph.", language: "Python" },
  { name: "Real_Time_Face_Anti-spoofing_Detection", desc: "YOLOv8-based real-time face anti-spoofing and liveness detection system.", language: "Python" },
  { name: "Car_front_Side_Detection", desc: "YOLOv8 car front and side detection used in a production vehicle imaging pipeline.", language: "Python" },
  { name: "jump-height-estimator", desc: "Real-time jump height estimator built with MediaPipe pose tracking and OpenCV.", language: "Python" },
  { name: "Computer_Vision_Task-Defective_Product_Detector", desc: "PyTorch computer vision model that automatically flags defective products.", language: "Python" },
  { name: "EduPDF-Chatbot-Ask-Your-Lesson", desc: "AI chatbot that lets students upload lesson PDFs and ask questions about them.", language: "Python" },
];

export default async function GithubSection() {
  let live: Record<string, Repo> = {};

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // never block render on GitHub

    const res = await fetch('https://api.github.com/users/prasannab4362/repos?per_page=100', {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: { 'User-Agent': 'Portfolio-AIML-App' },
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const all: Repo[] = await res.json();
      if (Array.isArray(all)) live = Object.fromEntries(all.map((r) => [r.name, r]));
    }
  } catch {
    // Fall back to the curated data below
  }

  const repos: Repo[] = featured.map((f, i) => {
    const r = live[f.name];
    return {
      id: r?.id ?? i,
      name: f.name,
      description: r?.description && r.description.length > 40 ? r.description : f.desc,
      html_url: r?.html_url ?? `https://github.com/prasannab4362/${f.name}`,
      stargazers_count: r?.stargazers_count ?? 0,
      language: r?.language ?? f.language,
      pushed_at: r?.pushed_at ?? '',
    };
  });

  const streakUrl =
    'https://github-readme-streak-stats.herokuapp.com/?user=prasannab4362&hide_border=true' +
    '&background=070b16&ring=2f5bff&fire=7894ff&currStreakNum=f4f6fb&currStreakLabel=7894ff' +
    '&sideNums=f4f6fb&sideLabels=9aa3b8&dates=5d6780&stroke=1a2236';

  return (
    <section className={`section ${styles.section}`} id="github-section">
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow reveal"><b>05</b> — Open source</span>
            <h2 className={`${styles.title} reveal`} style={{ ['--d' as string]: '80ms' }}>
              AI <em className="serif">repositories</em>
            </h2>
          </div>
          <a
            href="https://github.com/prasannab4362"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost reveal"
          >
            github.com/prasannab4362 <ArrowUpRight size={16} />
          </a>
        </div>

        <div className={styles.layout}>
          <div className={`${styles.streak} reveal`}>
            <span className={styles.streakLabel}>Contribution streak</span>
<StreakImage src={streakUrl} className={styles.streakImage} />
          </div>

          <ul className={styles.repos}>
            {repos.map((repo, i) => (
              <li key={repo.id} className="reveal" style={{ ['--d' as string]: `${i * 50}ms` }}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className={styles.repo}>
                  <span className={styles.repoIdx}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.repoMain}>
                    <span className={styles.repoName}>{repo.name.replace(/[_-]/g, ' ')}</span>
                    <span className={styles.repoDesc}>
                      {repo.description || 'Machine learning and artificial intelligence project repository.'}
                    </span>
                  </span>
                  <span className={styles.repoMeta}>
                    {repo.language && (
                      <span className={styles.lang}><span className={styles.langDot} />{repo.language}</span>
                    )}
                    <span className={styles.stars}>★ {repo.stargazers_count}</span>
                  </span>
                  <ArrowUpRight size={18} className={styles.repoArrow} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
