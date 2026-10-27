import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";
import Domains from "@/components/Domains";
import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Domains />
      <Stats />
      <CTASection />
    </PageLayout>
  );
}
