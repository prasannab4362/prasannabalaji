import HeroSection from "@/components/HeroSection/HeroSection";
import AboutSection from "@/components/AboutSection/AboutSection";
import SkillsMarquee from "@/components/SkillsMarquee/SkillsMarquee";
import ExperienceTimeline from "@/components/ExperienceTimeline/ExperienceTimeline";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import GithubSection from "@/components/GithubSection/GithubSection";
import TeachingSection from "@/components/TeachingSection/TeachingSection";
import ContactSection from "@/components/ContactSection/ContactSection";

export default function Home() {
  return (
    <div className="scroll-container">
      <div className="scroll-section">
        <HeroSection />
      </div>
      <div className="scroll-section">
        <AboutSection />
      </div>
      <div className="scroll-section">
        <SkillsMarquee />
      </div>
      <div className="scroll-section">
        <ExperienceTimeline />
      </div>
      <div className="scroll-section">
        <FeaturedProjects />
        <GithubSection />
      </div>
      <div className="scroll-section">
        <TeachingSection />
      </div>
      <div className="scroll-section">
        <ContactSection />
      </div>
    </div>
  );
}
