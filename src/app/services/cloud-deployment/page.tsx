import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Public & Private Cloud Deployment | Agile Intelligency",
  description: "We deploy fine-tuned decision models on the infrastructure that fits your needs: public cloud, private VPC, on-prem data centers, or air-gapped environments.",
};

const capabilities = [
  { title: "Public cloud deployment", desc: "For teams that want speed and elasticity, we deploy on managed cloud infrastructure — AWS, GCP, or Azure — with GPU autoscaling, cost-optimized instance selection, and production-grade monitoring. You get the convenience of public cloud with a model you own, not an API you rent." },
  { title: "Private cloud VPC deployment", desc: "For teams that need data sovereignty, we deploy inside your Virtual Private Cloud with no egress to external endpoints. The model runs in your tenancy, under your IAM policies, with your encryption keys. Your cloud bill reflects compute, not per-token API pricing." },
  { title: "On-premises GPU infrastructure", desc: "We configure and optimize your on-prem GPU servers for model training and inference: driver stacks, container runtimes, orchestration layers, and monitoring. Whether you are running NVIDIA A100s in a co-located rack or H100s in your own data center, we stand up the full serving stack." },
  { title: "Air-gapped and classified environments", desc: "Some data cannot touch the internet at all. We deliver fully air-gapped deployments with offline model updates, local container registries, and isolated monitoring dashboards. The deployment package is self-contained and auditable." },
  { title: "Inference optimization and scaling", desc: "We optimize model serving for your latency and throughput requirements: quantization, batching strategies, model parallelism, and auto-scaling. A model that takes 2 seconds per request on a default setup can often serve in under 200ms after optimization." },
  { title: "Edge deployment for distributed operations", desc: "For manufacturing floors, remote sites, or branch offices, we deploy lightweight inference containers that run on local hardware. Models are centrally trained and pushed to the edge, with local inference that works even when connectivity drops." },
];

const stats = [
  { value: "< 200ms", label: "p99 inference latency after optimization on client hardware" },
  { value: "0", label: "bytes of data sent to any third-party AI provider during inference" },
  { value: "70%", label: "average reduction in per-query cost vs. cloud API pricing at scale" },
];

export default function PrivateCloudDeploymentPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate reveal">
            <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          </nav>
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink reveal">Deployed wherever your data lives</h1>
            <p className="mt-8 text-lg leading-relaxed text-ink/70 reveal reveal-delay-1">
              Your model should run where it makes sense for your business — not where a vendor&apos;s pricing model pushes you.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/70 reveal reveal-delay-2">
              We deploy fine-tuned decision models on the infrastructure that fits your requirements: public cloud for speed and elasticity, private VPCs for data sovereignty, on-prem GPU clusters for full control, or air-gapped environments for classified workloads. You own the model everywhere it runs.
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
              Deployment options
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Six deployment patterns, one principle: you own the model</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">From public cloud to air-gapped — we deploy wherever your requirements demand.</p>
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

      {/* Proof */}
      <section className="bg-beige py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Proof
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">Performance on client hardware</h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 3)}`}>
                <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">{s.value}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client story */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Client story
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">A bank deploys credit risk scoring inside its own VPC</h2>
          </div>
          <div className="mt-8 space-y-6 reveal reveal-delay-1">
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              A mid-tier bank was using a third-party cloud API for credit risk scoring, sending applicant data to an external endpoint for every decision. Regulatory pressure and data-residency requirements made the arrangement increasingly untenable.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              We fine-tuned a risk model on the bank&apos;s own lending history and deployed it inside their private cloud VPC. Inference runs on the bank&apos;s own GPU instances, under their IAM policies, with zero data leaving their perimeter. The model achieved 91% precision on credit decisions while eliminating the third-party data-sharing requirement entirely.
            </p>
            <Link href="/case-studies/loan-approval-automation" className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-teal-ink">
              <span className="link-underline">Read the case study</span>
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us where your model needs to run"
        description="In the first session, we will assess your infrastructure, security requirements, and performance needs, then design a deployment architecture — public cloud, private VPC, on-prem, or hybrid — that fits your constraints."
      />
    </PageLayout>
  );
}
