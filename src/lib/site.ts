import type { Metadata } from 'next';
import {
  Bot, Image as ImageIcon, FileText, Scale, ShieldCheck, Mic,
  MessagesSquare, Clapperboard, Wand2, type LucideIcon,
} from 'lucide-react';

export const SITE_URL = 'https://prasannab.in';
export const SITE_NAME = 'Prasanna B — AI/ML Engineer';
export const GITHUB_URL = 'https://github.com/prasannab4362';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/prasanna-balaji18/';
// Contact is WhatsApp-only; the number is used in links but never displayed on the page.
const WHATSAPP_NUMBER = '918610318934';
export function whatsappLink(message = "Hi Prasanna, I found your portfolio and would like to talk.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Child pages that set `openGraph` replace the root's, so the generated image is attached explicitly.
const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Prasanna B — AI/ML Engineer & STEM Educator' };

/** Builds per-page metadata with canonical URL + matching Open Graph / Twitter tags. */
export function pageMetadata({
  title, description, path, keywords = [],
}: { title: string; description: string; path: string; keywords?: string[] }): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'profile', locale: 'en_IN', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  arch: string;
  metric: string;
  metricLabel: string;
  desc: string;
  tags: string[];
  categories: string[];
  icon: LucideIcon;
  link: string;
};

export const projects: Project[] = [
  {
    slug: 'rag-lead-assistant',
    title: "RAG Lead Assistant",
    subtitle: "AI chat that answers & captures leads",
    arch: "RAG · Vector search · LLM · Lead capture",
    metric: "Chat → Lead",
    metricLabel: "Answers questions, captures prospects",
    desc: "Retrieval-augmented chat assistant grounded in business knowledge. It answers visitor questions accurately from real documents and captures qualified leads — name, contact and intent — naturally inside the conversation.",
    tags: ["RAG Systems", "LLM", "Vector DB", "Lead Generation", "Chatbot"],
    categories: ["llm", "agentic-ai", "genai"],
    icon: MessagesSquare,
    link: `${GITHUB_URL}/AI_RAG_chatbot`,
  },
  {
    slug: 'ai-shorts-editor',
    title: "AI Shorts Editor",
    subtitle: "Raw footage to YouTube Shorts",
    arch: "Speech AI · Multimodal understanding · Auto-render",
    metric: "Raw → Short",
    metricLabel: "Cuts, captions & highlights — automated",
    desc: "Upload raw clips and a script; the AI understands the video and audio, transcribes the speech, chooses the cuts, and renders vertical YouTube Shorts with animated captions and highlighted keywords.",
    tags: ["Video AI", "Speech-to-Text", "Auto Captions", "Multimodal AI", "YouTube Shorts"],
    categories: ["media", "vlm", "genai"],
    icon: Clapperboard,
    link: GITHUB_URL,
  },
  {
    slug: 'open-source-image-editor',
    title: "AI Image Editor",
    subtitle: "Prompt-driven editing on open-source models",
    arch: "Diffusion · Segmentation · Inpainting",
    metric: "Open-source",
    metricLabel: "Self-hosted generative image editing",
    desc: "Carvona — an image editing pipeline built entirely on open-source diffusion and segmentation models. Select, remove, replace and restyle parts of an image with plain-language prompts, including professional automotive photo editing.",
    tags: ["Stable Diffusion", "Inpainting", "Segmentation", "Open-Source Models"],
    categories: ["genai", "computer-vision", "media"],
    icon: Wand2,
    link: `${GITHUB_URL}/Carvona`,
  },
  {
    slug: 'nami-agent',
    title: "Nami Agent",
    subtitle: "Autonomous multi-agent loop",
    arch: "LangGraph · LangChain · Cognitive loops",
    metric: "1.2s",
    metricLabel: "Multi-step planning",
    desc: "Autonomous workflow engine with dynamic tool-calling, calendar orchestration, and self-correcting agent execution loops.",
    tags: ["Agentic AI", "LangGraph", "LangChain", "Python"],
    categories: ["agentic-ai", "llm"],
    icon: Bot,
    link: "https://github.com/prasannab4362/Nami_agent",
  },
  {
    slug: 'buzz-card',
    title: "Buzz Card",
    subtitle: "Multimodal VLM document parser",
    arch: "Qwen3 · FireRedOCR · Vision-Language",
    metric: "280ms",
    metricLabel: "Structured JSON extraction",
    desc: "Vision-Language pipeline extracting business cards and unstructured documents into CRM entities zero-shot.",
    tags: ["VLM", "Qwen3", "FireRedOCR", "Computer Vision"],
    categories: ["vlm", "computer-vision"],
    icon: FileText,
    link: GITHUB_URL,
  },
  {
    slug: 'face-anti-spoofing',
    title: "Face Anti-Spoofing",
    subtitle: "Real-time liveness detection",
    arch: "Deep CNN · OpenCV · Biometrics",
    metric: "99.2%",
    metricLabel: "Anti-spoof accuracy",
    desc: "Production biometric security model distinguishing live human faces from 2D photos, masks, and screen replays in real time.",
    tags: ["TensorFlow", "CNN", "OpenCV", "Biometrics"],
    categories: ["computer-vision", "deep-learning"],
    icon: ShieldCheck,
    link: "https://github.com/prasannab4362/Real_Time_Face_Anti-spoofing_Detection",
  },
  {
    slug: 'diffusion-vehicle-studio',
    title: "Diffusion Vehicle Studio",
    subtitle: "Segmentation-guided inpainting",
    arch: "Stable Diffusion · ControlNet · YOLOv8",
    metric: "3.5s",
    metricLabel: "Photorealistic inpainting",
    desc: "Generative AI pipeline combining YOLOv8 segmentation with ControlNet to generate studio-grade vehicle visual presentations.",
    tags: ["Stable Diffusion", "ControlNet", "YOLOv8", "Inpainting"],
    categories: ["genai", "computer-vision"],
    icon: ImageIcon,
    link: "https://github.com/prasannab4362/Car_front_Side_Detection",
  },
  {
    slug: 'legal-ai-rag',
    title: "Legal AI & RAG Engine",
    subtitle: "Grounded legal intelligence",
    arch: "FAISS · Dense embeddings · Gemini 1.5",
    metric: "Cited",
    metricLabel: "Grounded citation retrieval",
    desc: "Legal intelligence platform indexing Constitution & IPC legal documents with dense vector search for zero-hallucination answers.",
    tags: ["RAG Systems", "FAISS", "LangChain", "Vector DB"],
    categories: ["llm", "genai"],
    icon: Scale,
    link: GITHUB_URL,
  },
  {
    slug: 'neural-voice-cloning',
    title: "Neural Voice Cloning",
    subtitle: "Speech synthesis",
    arch: "Neural vocoder · Speaker conditioning",
    metric: "Zero-shot",
    metricLabel: "Voice prosody transfer",
    desc: "Deep audio synthesis pipeline implementing speaker embeddings and neural vocoders for natural conversational speech.",
    tags: ["Audio ML", "TTS", "Neural Voice", "PyTorch"],
    categories: ["genai", "deep-learning", "media"],
    icon: Mic,
    link: GITHUB_URL,
  },
];

export const projectFilters = [
  { id: "all", name: "All" },
  { id: "llm", name: "LLMs & RAG" },
  { id: "agentic-ai", name: "Agentic AI" },
  { id: "media", name: "Video & Audio" },
  { id: "genai", name: "Generative AI" },
  { id: "computer-vision", name: "Computer Vision" },
  { id: "vlm", name: "Multimodal VLM" },
  { id: "deep-learning", name: "Deep Learning" },
];
