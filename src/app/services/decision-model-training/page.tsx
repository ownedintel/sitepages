import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Decision Model Fine-Tuning | Agile Intelligency",
  description: "We fine-tune open-weight models on your proprietary data so every prediction reflects how your business actually works. You own the weights.",
};

const capabilities = [
  { title: "Domain-specific fine-tuning on proprietary data", desc: "Generic APIs treat every company the same. We take open-weight foundation models and fine-tune them on your internal data: historical decisions, operational telemetry, customer behavior, pricing signals, or risk factors. The result is a model that understands your business, not a statistical average of the internet." },
  { title: "Structured decision pipelines", desc: "A model alone is not a decision system. We build the full pipeline: data preprocessing, feature engineering, model inference, post-processing, and human-in-the-loop review gates. Every prediction comes with a confidence score and an explanation trace your team can audit." },
  { title: "Continuous evaluation and retraining", desc: "Markets shift, products change, and customer behavior evolves. We deliver automated evaluation harnesses that measure model drift against your KPIs and trigger retraining when performance degrades, all running on your infrastructure with no external dependency." },
  { title: "Multi-model orchestration", desc: "Complex decisions often require multiple specialized models working together: a classifier to route, a scorer to rank, a generator to explain. We architect multi-model systems, if needed, where each component is fine-tuned for its specific task and the ensemble outperforms any single general-purpose model." },
  { title: "Full weight and code ownership", desc: "Every fine-tuned model we produce ships with its weights, training code, data pipeline definitions, evaluation suite, and the inference stack. Your team can retrain, modify, and deploy independently. There is no license key, no usage meter, no callback to our servers." },
];

const method = [
  { step: "Data audit and decision mapping", desc: "We start by understanding where decisions happen in your organization and which ones are high-value enough to automate. We audit the data that feeds those decisions, assess its quality, and define the metrics the model will be judged by." },
  { step: "Baseline and fine-tuning", desc: "We establish a baseline using the best available general-purpose model, then iteratively fine-tune on your data. Each iteration is evaluated against your metrics with side-by-side comparisons. You see the improvement at every step." },
  { step: "Production integration", desc: "The fine-tuned model is deployed into your decision workflow with monitoring, alerting, and fallback paths. We integrate with your existing systems, whether that is an ERP, a CRM, or a custom application." },
  { step: "Handoff and independence", desc: "We transfer all code, weights, pipelines, and documentation to your team. We train your engineers on retraining procedures and leave runbooks for every operational scenario. You are fully independent from day one after handoff." },
  { step: "Ongoing support and iteration", desc: "Independence does not mean you are on your own. We offer ongoing support for teams that want it: model performance reviews, retraining assistance, architecture guidance as your needs evolve, and rapid iteration when new use cases emerge. You decide the level of engagement — from async advisory to embedded support." },
];

const stats = [
  { value: "17%", label: "average accuracy improvement over generic cloud APIs on client-specific decision tasks", link: "/case-studies" },
  { value: "16 weeks", label: "median time from data audit to production-ready fine-tuned model" },
  { value: "100%", label: "of model weights, training code, and evaluation harnesses delivered to the client" },
];

export default function DecisionModelTrainingPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate reveal">
            <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          </nav>
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink reveal">Decision models trained on your data</h1>
            <p className="mt-8 text-lg leading-relaxed text-ink/70 reveal reveal-delay-1">
              Off-the-shelf AI endpoints give you average answers. Your decisions deserve models that understand your domain, your data, and your edge cases.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/70 reveal reveal-delay-2">
              Agile Intelligency fine-tunes open-weight foundation models on your proprietary data, delivering decision systems that outperform generic cloud APIs by wide margins. Every model ships with its weights, training code, the evaluation suite, and a scalable inference stack. You own everything.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-t border-ink/8 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Capabilities
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">What we build</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">Fine-tuned models that reflect your business, not a generic approximation.</p>
          </div>
          <div className="mt-16 space-y-8">
            {capabilities.map((cap, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} border border-ink/10 bg-paper p-8`}>
                <h3 className="font-display text-h3 text-ink">{cap.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{cap.desc}</p>
              </div>
            ))}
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
            <h2 className="font-display text-h2 text-ink mt-5">From your data to your model</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">Five steps, full transparency, complete ownership, and ongoing support if you want it.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {method.map((m, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} border border-ink/10 bg-paper p-8`}>
                <p className="font-display text-[2rem] leading-none tracking-tight text-teal">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-h3 text-ink mt-4">{m.step}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Proof
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Results from production deployments</h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 3)}`}>
                <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">{s.value}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{s.label}</p>
                {s.link && (
                  <Link href={s.link} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-teal-ink">
                    Case studies
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Bring us your highest-value decision"
        description="In the first working session, we will map your decision landscape, identify where fine-tuning will outperform generic APIs, and estimate the accuracy gain. If the numbers do not justify the project, we will tell you."
      />
    </PageLayout>
  );
}
