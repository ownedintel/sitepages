import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About | Agile Intelligency",
  description: "Agile Intelligency fine-tunes decision models and deploys them on client-owned infrastructure. No lock-in. No API rent. Full ownership.",
};

const principles = [
  { title: "You own everything.", description: "Model weights, training code, evaluation harnesses, deployment manifests. When we leave, nothing calls home." },
  { title: "Your data stays inside your walls.", description: "We work in your environment. Sensitive data never crosses a third-party boundary." },
  { title: "Fine-tuned beats generic.", description: "A model trained on your data outperforms the best cloud API on your specific decisions. That is the point." },
  { title: "Independence is the deliverable.", description: "We train your team to retrain, extend, and serve the models without us. We want you to stop needing us." },
  { title: "Honest assessments.", description: "If a fine-tuned model will not outperform the generic alternative for your use case, we say so before the engagement starts." },
];

const methods = [
  {
    step: "Assess",
    description: "We start with your decisions, not your data lake. In two weeks, we map where fine-tuned models will outperform generic APIs, estimate the accuracy gain, and kill the ideas that do not justify the investment. The output is a ranked plan with expected ROI on every line.",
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
        description="Agile Intelligency helps medium-to-large enterprises fine-tune decision models on their own data and deploy them on infrastructure they control. The moat is simple: you own the models, the training stack, and the inference pipeline. No cloud-provider lock-in. No API rent. The intelligence stays inside your walls."
      />

      {/* The short version */}
      <section className="border-t border-ink/8 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              The short version
            </p>
            <p className="mt-8 text-[1.0625rem] leading-[1.7] text-ink/80">
              Most enterprises rent their AI from cloud providers: per-token pricing, proprietary models they cannot inspect, data that leaves their perimeter with every API call. When the contract ends, the intelligence disappears.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/80">
              We take the opposite approach. We fine-tune open-weight foundation models on your proprietary data, deploy them on your infrastructure &mdash; public cloud, private cloud, or on-prem &mdash; and hand you everything: weights, training code, evaluation harnesses, serving stack. Your team can retrain, extend, and serve the models without calling us or paying a cloud provider for inference.
            </p>
          </div>
        </div>
      </section>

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

      {/* Principles */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Principles
            </p>
            <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">How we operate</h2>
          </div>

          <div className="mt-16 space-y-6">
            {principles.map((p, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} flex flex-col gap-2 border-l-2 border-teal/30 pl-8 py-4`}>
                <h3 className="font-display text-h3 text-ink">{p.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-ink/70">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="border-t border-ink/8 bg-beige py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Security
            </p>
            <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">Your data, your perimeter</h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/80">
              We deploy to the environment that fits your requirements: public cloud, private VPC, on-prem servers, or air-gapped networks. Training data stays under your control. Model weights are stored in your artifact registry. Inference runs on your infrastructure under your access controls.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 reveal reveal-delay-1">
            <div className="flex items-center gap-4 border border-ink/10 bg-paper px-8 py-6">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0 text-teal"><path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" stroke="currentColor" strokeWidth="1.5"/></svg>
              <span className="text-[0.95rem] text-ink/80">All work inside client-controlled environments</span>
            </div>
            <div className="flex items-center gap-4 border border-ink/10 bg-paper px-8 py-6">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0 text-teal"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="text-[0.95rem] text-ink/80">Zero data sent to external AI providers</span>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="See if ownership makes sense for you"
        description="Bring us a decision you are currently renting from a cloud API. We will tell you whether a fine-tuned model on your own data will outperform it, what it costs to build and own, and whether it is worth doing."
      />
    </PageLayout>
  );
}
