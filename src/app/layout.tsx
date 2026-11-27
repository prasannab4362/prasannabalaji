import type { Metadata, Viewport } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import CustomCursor from "@/components/CustomCursor/CustomCursor";
import RevealObserver from "@/components/Reveal/RevealObserver";
import { SITE_URL, SITE_NAME, GITHUB_URL, LINKEDIN_URL, projects } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#04060c",
  width: "device-width",
  initialScale: 1,
};

const description =
  "Prasanna B is an AI/ML Engineer in Coimbatore, India, building RAG chat assistants with lead capture, AI video editing for YouTube Shorts, open-source AI image editing, agentic AI and computer vision systems — and a STEM educator who teaches robotics and AI every Sunday to students from Class 2 upward.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Prasanna B | AI/ML Engineer — RAG, Agentic AI, Video & Image AI",
    template: "%s | Prasanna B — AI/ML Engineer",
  },
  description,
  applicationName: SITE_NAME,
  authors: [{ name: "Prasanna B", url: SITE_URL }],
  creator: "Prasanna B",
  category: "technology",
  icons: { icon: "/icon.jpg", apple: "/icon.jpg" },
  keywords: [
    "Prasanna B", "Prasanna Balaji", "Prasanna B AI ML Engineer", "AI ML Engineer Coimbatore",
    "AI Engineer India", "Machine Learning Engineer", "Generative AI Engineer", "Agentic AI Engineer",
    "RAG chatbot developer", "AI chatbot with lead generation", "AI video editing YouTube Shorts",
    "AI auto captions", "AI image editing open source", "Stable Diffusion inpainting",
    "Computer Vision Engineer", "LLM Engineer", "Vision-Language Models", "PyTorch Developer",
    "STEM educator Coimbatore", "Sunday robotics classes Coimbatore", "robotics and AI classes for kids", "AI portfolio",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Prasanna B | AI/ML Engineer & STEM Educator",
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "profile",
    firstName: "Prasanna",
    lastName: "B",
    username: "prasannab4362",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanna B | AI/ML Engineer & STEM Educator",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Prasanna B",
    alternateName: "Prasanna Balaji",
    url: SITE_URL,
    image: `${SITE_URL}/logo.jpg`,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    jobTitle: "AI/ML Engineer",
    worksFor: { "@type": "Organization", name: "Creative Bees" },
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    hasOccupation: [
      { "@type": "Occupation", name: "AI/ML Engineer", occupationLocation: { "@type": "City", name: "Coimbatore" } },
      { "@type": "Occupation", name: "STEM Educator", description: "Teaches robotics and AI every Sunday to students from Class 2 upward in Coimbatore." },
    ],
    knowsAbout: [
      "Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI",
      "Retrieval-Augmented Generation (RAG)", "AI Chatbots", "Lead Generation Automation",
      "AI Video Editing", "Automatic Captioning", "AI Image Editing", "Stable Diffusion",
      "Agentic AI", "Large Language Models (LLMs)", "Vision-Language Models (VLM)",
      "Computer Vision", "PyTorch", "TensorFlow", "MLOps", "Robotics", "Python", "STEM Education",
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: "Prasanna B — AI/ML Engineer Portfolio",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "AI/ML projects by Prasanna B",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: `${p.title} — ${p.subtitle}`,
            description: p.desc,
            codeRepository: p.link,
            keywords: p.tags.join(", "),
            author: { "@id": `${SITE_URL}/#person` },
          },
        })),
      },
    ],
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KBVVV4NS" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body id="top">
        <CustomCursor />
        <RevealObserver />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
