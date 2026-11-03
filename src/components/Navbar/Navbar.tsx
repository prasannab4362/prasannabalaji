"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { name: "Home", id: "home", path: "/" },
  { name: "About", id: "about", path: "/about" },
  { name: "Skills", id: "skills", path: "/skills" },
  { name: "Experience", id: "experience", path: "/experience" },
  { name: "Projects", id: "projects", path: "/projects" },
  { name: "Teaching", id: "teaching", path: "/teaching" },
  { name: "Contact", id: "contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollSection, setScrollSection] = useState("home");
  const activeSection = pathname === "/"
    ? scrollSection
    : navLinks.find(link => pathname === link.path)?.id ?? "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setScrollSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, "", `#${id}`);
      }
    }
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${isOpen ? styles.menuOpen : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} onClick={() => setIsOpen(false)} aria-label="Prasanna B — home">
          <Image src="/logo.jpg" alt="" className={styles.logo} width={36} height={36} priority />
          <span className={styles.brandText}>
            <span className={styles.name}>Prasanna B</span>
            <span className={styles.title}>AI / ML Engineer</span>
          </span>
        </Link>

        <nav className={styles.links} aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={pathname === "/" ? `#${link.id}` : link.path}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`${styles.link} ${activeSection === link.id ? styles.active : ''}`}
              aria-current={activeSection === link.id ? 'page' : undefined}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <a href="mailto:prasannamb4362@gmail.com" className={styles.cta}>
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>

        <button
          className={styles.menuToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`} aria-hidden={!isOpen}>
        <nav className={styles.mobileLinks} aria-label="Mobile">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={pathname === "/" ? `#${link.id}` : link.path}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`${styles.mobileLink} ${activeSection === link.id ? styles.activeMobile : ''}`}
              style={{ transitionDelay: isOpen ? `${80 + i * 45}ms` : '0ms' }}
              tabIndex={isOpen ? 0 : -1}
            >
              <span className={styles.mobileIdx}>0{i + 1}</span>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className={styles.mobileFoot}>
          <a href="mailto:prasannamb4362@gmail.com" tabIndex={isOpen ? 0 : -1}>prasannamb4362@gmail.com</a>
          <span>Coimbatore, India</span>
        </div>
      </div>
    </header>
  );
}
