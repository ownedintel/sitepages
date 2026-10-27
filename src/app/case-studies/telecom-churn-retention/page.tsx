import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Telecom Churn Retention Decisioning | Agile Intelligency",
  description: "A regional telecom deployed a decision model that identifies at-risk subscribers and decides which retention offer to present, reducing churn by 31%.",
};

export default function TelecomChurnCaseStudy() {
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
            <span className="inline-flex w-fit items-center bg-paper px-3 py-1 text-xs font-medium text-deep-teal ring-1 ring-teal/20 ring-inset reveal">Telecommunications</span>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-6 reveal reveal-delay-1">
              <span className="block text-[2.6rem] leading-none tracking-[-0.02em] text-teal lg:text-[3.2rem]">31%</span>
              <span className="mt-3 block">reduction in subscriber churn with targeted retention decisions</span>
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
                A regional telecom with 2.4 million subscribers was losing 4,800 customers per month. The retention team was running blanket discount campaigns — the same offer to every subscriber showing signs of disengagement. The approach was expensive and ineffective: high-value subscribers who would have stayed anyway received unnecessary discounts, while genuinely at-risk customers often got an offer that did not match their reason for leaving. Win-back rates on retention campaigns had dropped below 12%.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What we built</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                We fine-tuned a decision model on five years of the telecom&apos;s subscriber data: usage patterns, billing history, service calls, network quality metrics, plan changes, and churn outcomes. The model does not just predict who will churn — it decides what to do about it: which subscribers to contact, through which channel, with which specific offer (plan upgrade, discount, service credit, or no action), and when to make the intervention.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.7] text-ink/80">
                The system runs nightly on the telecom&apos;s private infrastructure, generating a prioritized list of retention actions for the next day. High-confidence decisions execute automatically through the CRM — triggering an SMS, an in-app offer, or a proactive service call. Borderline cases surface to retention agents with a recommended action and the reasoning behind it. No subscriber data leaves the telecom&apos;s network.
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">The outcome</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">31%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Reduction in monthly subscriber churn rate</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">3.2x</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Higher retention campaign win-back rate vs. blanket offers</p>
                </div>
                <div>
                  <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">22%</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">Lower retention spend by eliminating unnecessary discounts</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2 className="font-display text-h3 text-ink">What the client owns</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Fine-tuned churn intervention model with per-subscriber offer optimization
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Nightly batch pipeline integrated with their CRM and campaign management system
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Retraining pipeline that incorporates new churn outcomes monthly
                </li>
                <li className="flex items-start gap-3 text-[0.95rem] text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  Retention dashboard with intervention tracking and ROI attribution per offer type
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Your subscriber data knows who is leaving and why"
        description="Bring us your churn challenge. We will show you how a decision model trained on your subscriber data can target the right customers with the right offer at the right time."
      />
    </PageLayout>
  );
}
