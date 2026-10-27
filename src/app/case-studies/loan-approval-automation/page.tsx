import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Loan Approval Automation | Agile Intelligency",
  description: "A mid-tier bank replaced its cloud scoring API with a fine-tuned decision model that approves, conditionally approves, or declines loan applications in under 200ms.",
};

export default function LoanApprovalCaseStudy() {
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
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Financial Services</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">40%</span>
              <span className="mt-3 block">faster loan approvals with a decision model that owns the approve/deny call</span>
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
                A mid-tier bank with a consumer and SMB lending portfolio was sending every loan application to a third-party cloud API for credit scoring. The API returned a risk score, but the actual approve/deny decision still required a human underwriter to interpret the score, check internal policy rules, and make the call. Every application also meant sending applicant data to an external provider — an increasing regulatory and reputational risk. The result: slow decisions, inconsistent outcomes across underwriters, and growing compliance concerns about data residency.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on eight years of the bank&apos;s origination data: application details, approval decisions, loan terms granted, repayment performance, and default events. Unlike a scoring model that outputs a number for a human to interpret, this model outputs the decision itself: approve with standard terms, approve with modified terms (and which modifications), or decline with a reason code. The model&apos;s decision boundaries are calibrated to the bank&apos;s own risk appetite and policy rules.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                Inference runs inside the bank&apos;s private cloud VPC on their GPU instances, under their IAM policies and encryption keys. The model serves decisions via an internal API integrated with the loan origination system. Applications that fall into the model&apos;s high-confidence zone are auto-decided. Edge cases near the decision boundary are routed to a senior underwriter with a pre-populated recommendation and explainability trace. Zero bytes of applicant data leave the bank&apos;s perimeter.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">40%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Faster average time from application to decision</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">0</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Bytes of applicant data sent to any third-party provider</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">&lt; 200ms</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">p99 decision latency, integrated with loan origination workflow</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Fine-tuned loan decision model deployed in their VPC
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Retraining pipeline that runs quarterly on new origination and performance data
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Decision explainability module for regulatory reporting and audit
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Performance monitoring dashboard with drift alerts and decision distribution tracking
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your lending data is your advantage"
        description="Bring us your credit decisioning challenge. We will show you how a fine-tuned model on your own data can make the approve/deny call faster and more consistently than any third-party API."
      />
    </PageLayout>
  );
}
