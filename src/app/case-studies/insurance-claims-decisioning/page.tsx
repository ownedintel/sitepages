import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Insurance Claims Decisioning | Agile Intelligency",
  description: "A national insurer deployed an AI agent that auto-resolves 73% of claims by triaging, approving, and escalating — all running on-prem with full audit trails.",
};

export default function InsuranceClaimsCaseStudy() {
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
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Insurance</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">73%</span>
              <span className="mt-3 block">of claims auto-resolved by an AI agent trained on proprietary settlement data</span>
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
                A national property and casualty insurer was processing over 12,000 claims per month through a manual triage workflow. Every claim — from a straightforward windshield replacement to a complex liability dispute — entered the same queue and waited for a human adjuster to read it, classify it, and decide the next step. Average time-to-first-action was 4.2 days. Customer satisfaction scores were declining, and adjuster burnout was driving turnover above 30% annually.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on seven years of the insurer&apos;s claims data: submission details, adjuster notes, settlement outcomes, fraud flags, and policy terms. The model learned which claims could be auto-approved within policy limits, which needed specific adjuster expertise, and which carried fraud indicators requiring investigation.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                On top of the decision model, we built an AI agent that executes the full triage workflow: it reads incoming claim submissions, extracts key fields, cross-references policy terms, makes an approve/escalate/investigate decision, triggers the corresponding action in the claims management system, and generates an audit trail for every decision. Claims below the auto-approval threshold are paid out without human touch. Complex claims are routed to the right specialist adjuster with a pre-populated case summary.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                The entire system runs on the insurer&apos;s on-prem infrastructure. No policyholder data leaves their network. Human-in-the-loop escalation thresholds are configurable by claim type and dollar amount.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">73%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Of claims auto-resolved without human intervention</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">4.2 days &rarr; 8 min</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Average time-to-first-action on routine claims</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">100%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Audit trail coverage for every automated decision</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Fine-tuned claims decision model with configurable approval thresholds
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  AI agent orchestration layer integrated with their claims management system
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Retraining pipeline that incorporates new settlement outcomes quarterly
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Decision audit dashboard with per-claim explainability traces
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your claims data is your competitive advantage"
        description="Bring us your highest-volume claims workflow. We will show you which decisions can be automated, what accuracy to expect, and what it costs to own the system outright."
      />
    </PageLayout>
  );
}
