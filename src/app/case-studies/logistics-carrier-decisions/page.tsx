import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Logistics Carrier & Routing Decisions | Agile Intelligency",
  description: "A 3PL deployed a decision model that selects the optimal carrier, service level, and routing for every shipment, reducing freight costs by 18%.",
};

export default function LogisticsCarrierCaseStudy() {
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
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Logistics</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">18%</span>
              <span className="mt-3 block">lower freight costs from automated carrier and routing decisions</span>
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
                A third-party logistics provider handling 40,000 shipments per month across North America was assigning carriers manually. Operations coordinators selected carriers based on personal relationships and static rate sheets, often defaulting to the same two or three carriers regardless of lane, timing, or service requirements. The result: overpaying on lanes where cheaper options existed, missing consolidation opportunities, and inconsistent on-time delivery performance that was eroding shipper confidence.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on two years of the 3PL&apos;s shipment data: carrier performance by lane, actual vs. quoted transit times, damage rates, accessorial charges, fuel surcharge patterns, and shipper SLA requirements. The model makes the carrier selection decision for every shipment: which carrier, which service level, and whether to consolidate with other shipments on the same lane.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                The system integrates with the 3PL&apos;s TMS and runs in real time as shipments are tendered. For standard shipments, the model auto-assigns the carrier and books the load. For high-value or time-critical shipments, it presents the top three options with cost, transit time, and reliability scores to the coordinator for final approval. The model retrains weekly on new shipment outcomes to stay current with carrier performance shifts and rate changes.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">18%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Reduction in average freight cost per shipment</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">96.4%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">On-time delivery rate, up from 91.2%</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">85%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Of shipments auto-assigned without coordinator intervention</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Fine-tuned carrier selection model integrated with their TMS
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Weekly retraining pipeline incorporating new shipment outcomes and rate changes
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Consolidation engine that identifies multi-shipment opportunities per lane
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Carrier performance dashboard with lane-level cost and reliability tracking
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your shipment data knows the best carrier for every lane"
        description="Bring us your freight challenge. We will show you how a decision model trained on your lane performance data can select better carriers at lower cost, automatically."
      />
    </PageLayout>
  );
}
