import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Retail Pricing & Markdown Decisions | Agile Intelligency",
  description: "A specialty retailer deployed a decision model that automates markdown timing, depth, and promotion targeting across 600 stores, recovering $4.2M in margin.",
};

export default function RetailPricingCaseStudy() {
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
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Retail</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">$4.2M</span>
              <span className="mt-3 block">in recovered margin from automated markdown and promotion decisions</span>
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
                A specialty retailer with 600 stores and an e-commerce channel was making markdown and promotion decisions manually. Category managers relied on spreadsheets, gut instinct, and chain-wide rules of thumb. The result: some products were marked down too early (leaving margin on the table), others too late (leading to clearance write-offs), and promotions were broadcast to all customers regardless of purchase history. The company estimated it was losing over $6M annually to suboptimal pricing decisions.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on three years of the retailer&apos;s transactional data: SKU-level sell-through curves, markdown histories, promotion response rates, inventory positions, and customer purchase behavior across all 600 locations. The model does not predict demand — it makes the decision: when to mark down, by how much, and which customer segments to target with which promotions.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                The system runs nightly on the retailer&apos;s private cloud, generating markdown and promotion decisions for the next business day. Category managers review a dashboard of recommended actions with confidence scores and projected margin impact. High-confidence decisions above a configurable threshold execute automatically through the pricing system. Edge cases surface for human review with a full rationale trace.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">$4.2M</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">In recovered margin in the first year of deployment</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">34%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Reduction in end-of-season clearance inventory</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">600</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Stores receiving location-specific pricing decisions daily</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Fine-tuned pricing decision model with per-store and per-SKU granularity
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Nightly batch pipeline integrated with their pricing and promotion systems
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Retraining pipeline that incorporates new sell-through data weekly
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Category manager dashboard with margin projections and decision rationale
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your sales data knows the right price"
        description="Bring us your pricing challenge. We will show you how a decision model trained on your sell-through data can make better markdown and promotion calls than any spreadsheet."
      />
    </PageLayout>
  );
}
