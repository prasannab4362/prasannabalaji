import SkillsMarquee from "@/components/SkillsMarquee/SkillsMarquee";

export const metadata = {
  title: "Skills & Arsenal | Prasanna B — AI/ML Engineer",
  description: "Technical AI arsenal including PyTorch, Deep Learning, Generative AI, Agentic workflows, Computer Vision, and MLOps.",
};

export default function SkillsPage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <SkillsMarquee />
    </main>
  );
}
