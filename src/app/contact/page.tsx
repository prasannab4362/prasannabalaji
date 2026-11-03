import { pageMetadata } from "@/lib/site";
import ContactSection from "@/components/ContactSection/ContactSection";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Prasanna B, AI/ML Engineer in Coimbatore, India — for AI engineering roles, RAG and generative AI projects, freelance work, or STEM teaching collaborations.",
  path: "/contact",
  keywords: ["hire AI engineer", "AI freelancer Coimbatore", "contact Prasanna B"],
});

export default function ContactPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <ContactSection />
    </main>
  );
}
