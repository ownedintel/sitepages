import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Careers | Agile Intelligency",
  description: "Join Agile Intelligency. Build fine-tuned decision models and deploy them on client-owned infrastructure.",
};

export default function CareersPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Careers"
        title="Build AI that clients actually own"
        description="We fine-tune decision models on proprietary data and deploy them on infrastructure our clients control. If you care about model ownership, private deployment, and building real competitive moats, we should talk."
      />

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Open roles
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">No open roles right now</h2>
            <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-ink/70">
              We are between searches at the moment. Roles go live here the moment they open, so check back soon.
            </p>
          </div>

          <div className="mt-16 flex min-h-[300px] items-center justify-center border border-dashed border-ink/15 bg-beige/50 reveal reveal-delay-1">
            <div className="text-center px-8">
              <svg viewBox="0 0 24 24" fill="none" className="mx-auto h-12 w-12 text-teal/25">
                <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <p className="mt-4 text-sm text-slate">No positions listed</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
