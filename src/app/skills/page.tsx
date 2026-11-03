import { pageMetadata } from "@/lib/site";
import SkillsMarquee from "@/components/SkillsMarquee/SkillsMarquee";

export const metadata = pageMetadata({
  title: "Skills & Toolkit",
  description: "AI/ML skills of Prasanna B: PyTorch, TensorFlow, LangChain, LangGraph, RAG, vision-language models, Stable Diffusion, OpenCV, FastAPI, Docker and MLOps.",
  path: "/skills",
  keywords: ["PyTorch", "LangChain", "RAG", "Stable Diffusion", "AI skills"],
});

export default function SkillsPage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <SkillsMarquee />
    </main>
  );
}
