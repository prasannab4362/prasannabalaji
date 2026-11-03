import { pageMetadata } from "@/lib/site";
import TeachingSection from "@/components/TeachingSection/TeachingSection";

export const metadata = pageMetadata({
  title: "Sunday Robotics & AI Classes — STEM Teaching in Coimbatore",
  description: "Every Sunday, AI/ML Engineer Prasanna B teaches robotics and AI to students from Class 2 upward in Coimbatore — hands-on robots, electronics, coding, Python and artificial intelligence. 150+ students and professionals mentored.",
  path: "/teaching",
  keywords: ["Sunday robotics classes Coimbatore", "robotics classes for kids Coimbatore", "AI classes for school students", "weekend robotics and AI class", "STEM teacher Coimbatore", "Arduino class for kids", "coding classes Class 2", "Python for school students"],
});

export default function TeachingPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <TeachingSection index="01" />
    </main>
  );
}
