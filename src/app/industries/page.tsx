import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Industries from "@/components/Industries";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Industries | Agile Intelligency",
  description: "Decision models fine-tuned for insurance, manufacturing, retail, finance, telecommunications, and logistics. Deployed on your infrastructure, owned by you.",
};

export default function IndustriesPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Industries we serve"
        title="Decision models for every regulated, data-rich industry"
        description="Every industry below has high-volume decisions that are still made manually or by generic cloud APIs. We fine-tune models on your proprietary data so those decisions are faster, more accurate, and fully owned by you."
      />
      <Industries hideHeader />
      <CTASection />
    </PageLayout>
  );
}
