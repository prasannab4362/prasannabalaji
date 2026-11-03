import { pageMetadata } from "@/lib/site";
import AboutSection from "@/components/AboutSection/AboutSection";
import Certifications from "@/components/Certifications/Certifications";

export const metadata = pageMetadata({
  title: "About",
  description: "About Prasanna B — from robotics engineer to Python developer to AI/ML Engineer at Creative Bees, Coimbatore. Career path, core AI competencies and certifications.",
  path: "/about",
  keywords: ["About Prasanna B", "AI ML Engineer career", "Robotics to AI"],
});

export default function AboutPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <AboutSection />
      <Certifications />
    </main>
  );
}
