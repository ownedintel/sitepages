import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Full-Stack AI Ownership | Agile Intelligency",
  description: "When we leave, you keep everything: model weights, training code, evaluation harnesses, deployment manifests. No lock-in. No API rent. The moat is yours.",
};

const pillars = [
  { title: "Model weights are yours", desc: "Every fine-tuned model ships as a deliverable you can store, copy, and deploy without restriction. No license keys, no usage meters, no phone-home telemetry. The weights live on your storage, versioned in your artifact registry." },
  { title: "Training pipeline is yours", desc: "We deliver the full training stack as reproducible code: data preprocessing, feature engineering, fine-tuning scripts, hyperparameter configurations, and evaluation harnesses. Your ML engineers can retrain the model on new data without calling us." },
  { title: "Inference stack is yours", desc: "The serving infrastructure runs on your hardware under your control. We deliver containerized model servers, load balancers, monitoring dashboards, and auto-scaling configurations. No runtime dependency on external services." },
  { title: "Evaluation and monitoring is yours", desc: "We build automated evaluation pipelines that compare model performance against your KPIs on every retraining cycle. Drift detection, accuracy monitoring, and alerting all run locally. You know when the model needs attention before your customers do." },
  { title: "Knowledge transfer is included", desc: "Every engagement ends with structured knowledge transfer: documentation, runbooks, hands-on training for your engineering team, and a period of supported independence. We want you to stop needing us." },
];

const comparison = [
  { aspect: "Model weights", cloud: "Proprietary, inaccessible", ours: "Delivered to your storage, fully owned" },
  { aspect: "Training data", cloud: "May be used for provider improvement", ours: "Never leaves your environment" },
  { aspect: "Inference cost", cloud: "Per-token or per-request pricing", ours: "Fixed hardware cost, no usage fees" },
  { aspect: "Availability", cloud: "Subject to provider uptime and rate limits", ours: "Your SLA, your infrastructure" },
  { aspect: "Customization", cloud: "Limited fine-tuning options", ours: "Full control over architecture and training" },
  { aspect: "Vendor dependency", cloud: "Locked to provider ecosystem", ours: "Zero external dependencies" },
];

export default function FullStackOwnershipPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate reveal">
            <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          </nav>
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink reveal">No lock-in. No API rent. Yours forever.</h1>
            <p className="mt-8 text-lg leading-relaxed text-ink/70 reveal reveal-delay-1">
              Most AI vendors build a dependency. We build an asset you own outright.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/70 reveal reveal-delay-2">
              When an engagement ends, you keep the model weights, the training code, the evaluation harnesses, and the deployment manifests. Your team can retrain, extend, and serve the models without calling us or paying a cloud provider for inference. The intelligence becomes your competitive moat, not a rented service that disappears when the contract ends.
            </p>
          </div>
        </div>
      </section>

      {/* Five pillars */}
      <section className="border-t border-ink/8 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              What you own
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Every layer of the stack</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">Five deliverables, each fully owned by you, with no ongoing dependency on us or any cloud provider.</p>
          </div>
          <div className="mt-16 space-y-8">
            {pillars.map((p, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} border border-ink/10 bg-paper p-8`}>
                <h3 className="font-display text-h3 text-ink">{p.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-beige py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Comparison
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Cloud API vs. owned infrastructure</h2>
          </div>
          <div className="mt-16 overflow-x-auto">
            <table className="w-full border-collapse reveal reveal-delay-1">
              <thead>
                <tr className="border-b-2 border-ink/15">
                  <th className="py-4 pr-8 text-left text-sm font-medium text-ink/60"></th>
                  <th className="py-4 pr-8 text-left text-sm font-medium text-ink/60">Cloud AI Provider</th>
                  <th className="py-4 text-left text-sm font-medium text-teal-ink">Agile Intelligency</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-ink/8">
                    <td className="py-4 pr-8 text-[0.95rem] font-medium text-ink">{row.aspect}</td>
                    <td className="py-4 pr-8 text-[0.95rem] text-ink/60">{row.cloud}</td>
                    <td className="py-4 text-[0.95rem] text-ink/80">{row.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The moat */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              The moat
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Why ownership matters</h2>
          </div>
          <div className="mt-8 space-y-6 reveal reveal-delay-1">
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              When your competitor uses the same cloud API you do, neither of you has an advantage. The model is the same. The data leaves both perimeters. The pricing is the same per-token fee.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              When you own a model fine-tuned on your proprietary data, running on your infrastructure, the advantage compounds. Every retraining cycle makes the model more attuned to your business. Your competitor cannot replicate it because they do not have your data. And because inference is a fixed hardware cost, the economics improve with scale rather than degrading.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              That is the moat we build. It belongs to you.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Stop renting intelligence"
        description="In the first session, we will audit your current AI spend, map what you are paying cloud providers for inference, and show you what ownership looks like, both technically and financially."
      />
    </PageLayout>
  );
}
