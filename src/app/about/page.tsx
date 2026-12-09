import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About | Agile Intelligency",
  description: "We fine-tune decision models on your data and deploy them on your infrastructure. You own the models, the code, and the serving stack.",
};

const methods = [
  {
    step: "Assess",
    description: "We start with your decisions, not your data lake. Two weeks to figure out where a custom model will actually outperform what you're using today, and where it won't. You get a ranked list with expected ROI estimates.",
  },
  {
    step: "Build",
    description: "A senior engineering team fine-tunes models on your proprietary data, working inside your environment. We build to production standards from the first commit: versioned data, evaluation harnesses, automated retraining pipelines. A working model is in front of users by week six.",
  },
  {
    step: "Deploy & Transfer",
    description: "We deploy to your infrastructure, optimize for your latency and throughput requirements, and then transfer everything: code, weights, pipelines, documentation, and runbooks. Your team is trained to operate independently.",
  },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="About Agile Intelligency"
        title="We build AI you actually own"
        description="We're a small, fast-moving team in Seattle. Our engineers and applied scientists have built production models at Google, Meta, and Microsoft. Now we help enterprises train decision models on their own data and run them on their own infrastructure. When we're done, you have the models, the training pipeline, and the serving stack. No API fees, no vendor dependency."
      />
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12 -mt-6 pb-8">
        <Link
          href="/contact-us"
          className="group/link inline-flex items-center gap-2 text-sm font-medium text-teal-ink reveal"
        >
          <span className="link-underline">Schedule a call to get to know us</span>
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {/* Method */}
      <section className="bg-beige py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Method
            </p>
            <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">Assess. Build. Transfer.</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">Three phases. Full ownership at the end.</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {methods.map((m, i) => (
              <div key={m.step} className={`reveal reveal-delay-${i + 1}`}>
                <div className="flex h-full flex-col border border-ink/10 bg-paper p-8">
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-display text-h3 text-ink mt-5">{m.step}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Curious whether it's worth it for your use case?"
        description="Bring us a decision you're currently thinking to automate or already making with a cloud API. We'll tell you if a custom model would do it better, what it would cost, and whether the ROI justifies the project."
      />
    </PageLayout>
  );
}
