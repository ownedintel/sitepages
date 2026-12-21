import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import DecisionDemo from "@/components/demo/DecisionDemo";

export const metadata: Metadata = {
  title: "Decision Model Playground | Agile Intelligency",
  description:
    "Experiment with a foundation decision model: describe a situation, ask typed questions, and see probabilities over your options in a single pass.",
};

export default function DemoPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Playground"
        title="Decision Model"
        titleAccent="Playground"
        description="Here you can experiment with a foundation decision model used in some of our projects. As a foundation model, its accuracy improves significantly when fine-tuned on your proprietary data."
      />

      <section className="pb-16 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <DecisionDemo />

          {/* CTA */}
          <div className="mt-12 rounded-lg border border-teal/20 bg-teal/5 px-6 py-5 max-w-3xl">
            <p className="text-sm text-ink/80">
              Want to have access to the API with the generic or a custom model?{" "}
              <a href="/contact-us" className="font-medium text-teal-ink hover:text-teal">
                Talk to us
              </a>
              .
            </p>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 border-t border-ink/5 pt-6 text-xs text-slate max-w-3xl">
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
