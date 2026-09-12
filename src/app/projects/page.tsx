import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import GithubSection from "@/components/GithubSection/GithubSection";

export const metadata = {
  title: "AI Projects & Models | Prasanna B — AI/ML Engineer",
  description: "Featured AI & ML projects, autonomous agentic systems, multimodal VLM models, and computer vision architectures by Prasanna B.",
};

export default function ProjectsPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <FeaturedProjects />
      <GithubSection />
    </main>
  );
}
