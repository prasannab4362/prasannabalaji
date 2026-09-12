import ExperienceTimeline from "@/components/ExperienceTimeline/ExperienceTimeline";

export const metadata = {
  title: "Experience & Roadmap | Prasanna B — AI/ML Engineer",
  description: "Professional experience of Prasanna B as an AI/ML Engineer and Machine Learning Instructor.",
};

export default function ExperiencePage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <ExperienceTimeline />
    </main>
  );
}
