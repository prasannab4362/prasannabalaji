import AboutSection from "@/components/AboutSection/AboutSection";
import Certifications from "@/components/Certifications/Certifications";

export const metadata = {
  title: "About | Prasanna B — AI/ML Engineer",
  description: "Learn more about Prasanna B's background, AI research, deep learning experience, and certifications.",
};

export default function AboutPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <AboutSection />
      <Certifications />
    </main>
  );
}
