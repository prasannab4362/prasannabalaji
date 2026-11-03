import React from 'react';
import styles from './TeachingSection.module.css';
import { Lightbulb, Cpu, Code2, BrainCircuit, CalendarDays, ArrowUpRight } from 'lucide-react';
import { whatsappLink, GITHUB_URL, SITE_URL } from '@/lib/site';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';

const path = [
  {
    level: "Class 2 – 5",
    stage: "Curiosity",
    icon: Lightbulb,
    desc: "First robots, simple machines and block-based coding — making logic and problem-solving feel like play.",
    topics: ["Simple robots", "Block coding", "How machines think"],
  },
  {
    level: "Class 6 – 10",
    stage: "Building",
    icon: Cpu,
    desc: "Arduino, sensors and motors, then a first real programming language — learning by making robots move.",
    topics: ["Arduino", "Sensors & motors", "Python basics"],
  },
  {
    level: "Class 11 – College",
    stage: "Engineering",
    icon: Code2,
    desc: "Python, Raspberry Pi and computer vision projects that connect classroom maths to working AI.",
    topics: ["Python", "Raspberry Pi", "Computer vision"],
  },
  {
    level: "Graduates & professionals",
    stage: "Applied AI",
    icon: BrainCircuit,
    desc: "Machine learning, software testing and production AI workflows — the skills used on real engineering teams.",
    topics: ["Machine learning", "Software testing", "AI engineering"],
  },
];

const principles = [
  { k: "Build first", v: "Every class ends with something that works — a circuit, a robot, a model." },
  { k: "Explain simply", v: "If a Class 2 student can't follow it, the explanation isn't finished yet." },
  { k: "Keep learning", v: "I teach what I'm learning; Sunday classes and production AI sharpen each other." },
];

const resources = [
  { name: "AI/ML mini projects for students", repo: "AIML-Projects" },
  { name: "Raspberry Pi Pico & MicroPython", repo: "Micropython-Raspberry-Pi-PICO" },
  { name: "Arduino experiments", repo: "Arduino" },
  { name: "Robo Soccer", repo: "Robo-Soccer" },
];

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Sunday Robotics & AI Classes",
  description: "Weekly hands-on robotics, electronics, coding and artificial intelligence classes for students from Class 2 upward in Coimbatore, taught by AI/ML Engineer Prasanna B.",
  url: `${SITE_URL}/teaching`,
  educationalLevel: "Class 2 and above",
  teaches: ["Robotics", "Electronics", "Coding", "Python", "Artificial Intelligence"],
  inLanguage: ["en", "ta"],
  provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Prasanna B", url: SITE_URL },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    courseSchedule: { "@type": "Schedule", byDay: "https://schema.org/Sunday", repeatFrequency: "P1W" },
    location: {
      "@type": "Place",
      name: "Coimbatore",
      address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    },
    instructor: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Prasanna B" },
  },
};

export default function TeachingSection({ index = "06" }: { index?: string }) {
  return (
    <section className="section" id="teaching">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal"><b>{index}</b> — Teaching &amp; STEM</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              Every Sunday, <em>robotics &amp; AI.</em>
            </h2>
            <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
              My passion beyond production AI is <strong>STEM education</strong>. Every Sunday I teach
              <strong> robotics and AI to students in my home area in Coimbatore</strong> — from Class 2
              children building their first robot to older students training their first AI model.
              Across classes and workshops I have mentored <strong>150+ students and professionals</strong>.
            </p>
          </div>
        </div>

        {/* Sunday class highlight */}
        <div className={`${styles.sunday} reveal`}>
          <div className={styles.sundayDay}>
            <CalendarDays size={22} strokeWidth={1.5} aria-hidden="true" />
            <span className={styles.dayName}>Sunday</span>
            <span className={styles.dayMeta}>Every week · Coimbatore</span>
          </div>
          <div className={styles.sundayBody}>
            <h3 className={styles.sundayTitle}>
              Sunday Robotics &amp; AI Classes <span className="serif">for young learners</span>
            </h3>
            <p className={styles.sundayText}>
              Hands-on sessions in my neighbourhood where students build and program robots, explore
              sensors and electronics, and learn how AI sees, listens and decides — explained simply,
              starting from Class 2.
            </p>
            <ul className={styles.sundayTags}>
              {["Robotics", "Electronics", "Coding", "Artificial Intelligence", "Class 2 & up"].map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </div>
          <a
            className="btn btn-primary"
            href={whatsappLink("Hi Prasanna, I'd like to know about the Sunday Robotics & AI classes for my child.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Enquire on WhatsApp
          </a>
        </div>

        <ol className={styles.path} aria-label="Learning path by class level">
          {path.map((p, i) => {
            const Icon = p.icon;
            return (
              <li key={p.stage} className={`${styles.step} reveal`} style={{ ['--d' as string]: `${i * 90}ms` }}>
                <div className={styles.stepTop}>
                  <span className={styles.stepIdx}>0{i + 1}</span>
                  <span className={styles.level}>{p.level}</span>
                </div>
                <Icon size={26} strokeWidth={1.4} className={styles.icon} aria-hidden="true" />
                <h3 className={styles.stage}>{p.stage}</h3>
                <p className={styles.desc}>{p.desc}</p>
                <ul className={styles.topics}>
                  {p.topics.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className={styles.lower}>
          <div className={`${styles.stat} reveal`}>
            <span className={styles.statNum}>150<span>+</span></span>
            <span className={styles.statLabel}>Students &amp; professionals mentored</span>
          </div>
          <dl className={styles.principles}>
            {principles.map((p, i) => (
              <div key={p.k} className={`${styles.principle} reveal`} style={{ ['--d' as string]: `${i * 80}ms` }}>
                <dt>{p.k}</dt>
                <dd>{p.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`${styles.resources} reveal`}>
          <span className={styles.resLabel}>Open teaching material on GitHub</span>
          <ul className={styles.resList}>
            {resources.map((r) => (
              <li key={r.repo}>
                <a href={`${GITHUB_URL}/${r.repo}`} target="_blank" rel="noopener noreferrer" className={styles.resLink}>
                  {r.name} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
