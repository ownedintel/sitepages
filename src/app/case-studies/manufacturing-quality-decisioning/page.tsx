import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Manufacturing Quality Decisioning | Agile Intelligency",
  description: "An automotive parts manufacturer deployed an inline decision model that accepts or rejects every unit on the line, achieving 92% first-pass yield.",
};

export default function ManufacturingQualityCaseStudy() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate reveal">
            <Link href="/" className="transition-colors hover:text-ink">Home</Link>
            <span className="text-ink/30">/</span>
            <Link href="/case-studies" className="transition-colors hover:text-ink">Case Studies</Link>
          </nav>
          <div>
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Manufacturing</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">92%</span>
              <span className="mt-3 block">first-pass yield after deploying an inline quality decision model</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/8 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <article className="max-w-3xl space-y-12">
            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The situation</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                An automotive parts manufacturer running six production lines was relying on statistical sampling for quality control — inspecting one in every twenty units off the line. Defective parts that slipped through sampling were caught downstream by OEM customers, triggering costly recalls, rework charges, and contract penalties. First-pass yield hovered at 84%, and the quality team had no way to inspect every unit without slowing throughput to a crawl.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on three years of the manufacturer&apos;s quality data: inspection results, defect classifications, machine parameters at time of production, raw material batch properties, and environmental conditions. The model makes an accept/reject decision for every unit as it comes off the line, using sensor readings and process parameters captured in real time.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                Inference runs on hardened edge servers installed at each production line, processing unit data in under 50ms so the line never pauses. Rejected units are automatically diverted to a rework station with a defect classification and probable root cause. The model retrains monthly on new inspection data to stay calibrated as materials and machine conditions evolve. All processing stays on the plant floor — no production data leaves the facility.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">92%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">First-pass yield, up from 84% with statistical sampling</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">100%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Of units inspected inline with zero throughput reduction</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">78%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Reduction in downstream rework and customer-reported defects</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Line-specific quality decision models running on edge hardware at each production line
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Monthly retraining pipeline incorporating new inspection and defect data
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Root-cause analysis module that tags rejected units with probable defect origin
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Quality dashboard with line-level yield tracking and drift alerts
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your production data knows what good looks like"
        description="Bring us your quality challenge. We will show you how a decision model trained on your inspection data can accept or reject every unit on the line without slowing throughput."
      />
    </PageLayout>
  );
}
