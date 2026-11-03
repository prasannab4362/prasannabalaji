import { pageMetadata } from "@/lib/site";
import ExperienceTimeline from "@/components/ExperienceTimeline/ExperienceTimeline";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Professional experience of Prasanna B: AI/ML Engineer and Python Developer at Creative Bees, and Robotics Engineer & trainer at Robomatic, Coimbatore.",
  path: "/experience",
  keywords: ["AI ML Engineer experience", "Creative Bees", "Robomatic"],
});

export default function ExperiencePage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <ExperienceTimeline />
    </main>
  );
}
