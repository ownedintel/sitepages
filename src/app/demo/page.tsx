import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import DecisionDemo from "@/components/demo/DecisionDemo";

export const metadata: Metadata = {
  title: "Decision Model Demo | Agile Intelligency",
  description:
    "Try a live decision model: describe a situation, ask typed questions, and see probabilities over your options in a single pass.",
};

export default function DemoPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <PageHero
            eyebrow="Live demo"
            title="Decision Model"
            titleAccent="Demo"
            description="Describe a situation, ask typed questions with options, and see the model's answer with a probability for each option — in a single forward pass, no text generation."
          />

          <div className="mt-12">
            <DecisionDemo />
          </div>

          {/* Disclaimer */}
          <div className="mt-12 border-t border-ink/5 pt-6 text-xs text-slate max-w-3xl">
            <p>
              AI-generated results; may be wrong. Not for decisions about people.
              Powered by Perplexity Decider v1.3 through the Vercel AI Gateway.
            </p>
            <p className="mt-2">
              <a href="/privacy" className="text-teal-ink hover:text-teal">
                Privacy notice
              </a>
              {" · "}
              <a href="/terms" className="text-teal-ink hover:text-teal">
                Terms of use
              </a>
              {" · "}
              <a
                href="mailto:privacy@agileintelligency.com"
                className="text-teal-ink hover:text-teal"
              >
                Contact
              </a>
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
