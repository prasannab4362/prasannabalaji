import React from 'react';
import styles from './Certifications.module.css';

const certs = [
  { name: "Data Analysis using Python", issuer: "NIELIT", date: "June–July 2024" },
  { name: "Data Analytics using R", issuer: "Vani Analytics", date: "October 2023" },
  { name: "Google Data Analytics", issuer: "Coursera", date: "April 2023" },
];

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal"><b>+</b> — Credentials</span>
          <div className="section-head__main">
            <h2 className="display reveal" style={{ ['--d' as string]: '80ms' }}>
              <em>Certifications.</em>
            </h2>
          </div>
        </div>

        <ul className={styles.list}>
          {certs.map((cert, i) => (
            <li key={cert.name} className={`${styles.item} reveal`} style={{ ['--d' as string]: `${i * 80}ms` }}>
              <span className={styles.idx}>0{i + 1}</span>
              <h3 className={styles.name}>{cert.name}</h3>
              <span className={styles.issuer}>{cert.issuer}</span>
              <span className={styles.date}>{cert.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
