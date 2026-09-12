import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import CustomCursor from "@/components/CustomCursor/CustomCursor";

export const metadata: Metadata = {
  title: "Prasanna B | AI/ML Engineer — Generative AI, Agentic Systems & Computer Vision",
  description: "Portfolio of Prasanna B, AI/ML Engineer specializing in Agentic AI Systems, Large Language Models (LLMs), Vision-Language Models (VLM), Computer Vision, and production ML pipelines.",
  icons: {
    icon: '/icon.jpg',
    apple: '/icon.jpg',
  },
  keywords: [
    "Prasanna B",
    "Prasanna B AI ML Engineer",
    "AI ML Engineer",
    "Machine Learning Engineer",
    "Agentic AI Engineer",
    "Generative AI Specialist",
    "Computer Vision Engineer",
    "LLM Engineer",
    "PyTorch Developer",
    "Deep Learning Engineer",
    "MLOps Engineer",
    "Coimbatore AI Engineer"
  ],
  alternates: {
    canonical: "https://prasannab.in"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Prasanna B | AI/ML Engineer & Generative AI Systems Architect",
    description: "Building production-grade AI models, autonomous agentic workflows, and high-performance ML pipelines.",
    url: "https://prasannab.in",
    siteName: "Prasanna B AI/ML Portfolio",
    locale: "en_US",
    type: "profile",
    firstName: "Prasanna",
    lastName: "B",
    username: "prasannab4362",
    images: [
      {
        url: "https://prasannab.in/logo.jpg",
        width: 800,
        height: 800,
        alt: "Prasanna B Logo",
      }
    ],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Prasanna B",
    "alternateName": "Prasanna Balaji",
    "url": "https://prasannab.in",
    "image": "https://prasannab.in/logo.jpg",
    "sameAs": [
      "https://github.com/prasannab4362",
      "https://www.linkedin.com/in/prasanna-balaji18/"
    ],
    "jobTitle": "AI/ML Engineer",
    "worksFor": {
      "@type": "Organization",
      "name": "Creative Bees"
    },
    "description": "Prasanna B is an AI/ML Engineer specializing in Agentic workflows, Vision-Language Models (VLM), Computer Vision, RAG architectures, Deep Learning, and production ML pipelines.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Agentic AI",
      "Vision-Language Models (VLM)",
      "Computer Vision",
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "RAG Systems",
      "PyTorch",
      "TensorFlow",
      "MLOps"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
        <Script src="https://platform.linkedin.com/badges/js/profile.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
