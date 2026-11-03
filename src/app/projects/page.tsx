import { pageMetadata } from "@/lib/site";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import GithubSection from "@/components/GithubSection/GithubSection";

export const metadata = pageMetadata({
  title: "AI Projects — RAG, Video & Image AI",
  description: "AI projects by Prasanna B: RAG chat assistant with lead capture, AI video editor for YouTube Shorts with auto captions, open-source AI image editing, agentic AI, VLM document parsing and face anti-spoofing.",
  path: "/projects",
  keywords: ["RAG chatbot lead generation", "AI YouTube Shorts editor", "AI auto captions", "open source AI image editing", "AI projects portfolio"],
});

export default function ProjectsPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <FeaturedProjects />
      <GithubSection />
    </main>
  );
}
