import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Careers | Agile Intelligency",
  description: "Join Agile Intelligency. Build fine-tuned decision models and deploy them on client-owned infrastructure.",
};

const openRoles = [
  {
    title: "B2B Marketing / Business Development Contractor",
    type: "Commission Only (1099)",
    location: "Seattle / Remote",
    applyUrl: "https://wellfound.com/l/2CUJUt",
    description:
      "Help enterprises discover sovereign AI. You will identify and engage mid-to-large companies that would benefit from fine-tuned decision models on their own infrastructure. Commission-based, fully remote.",
  },
];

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
            <h2 className="font-display text-h2 text-ink mt-5">Current openings</h2>
          </div>

          <div className="mt-12 space-y-6">
            {openRoles.map((role, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} border border-ink/10 bg-paper p-8 sm:p-10`}>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <h3 className="font-display text-h3 text-ink">{role.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <span className="inline-flex items-center border border-ink/10 bg-beige px-3 py-1 text-xs font-medium text-ink/70">
                        {role.type}
                      </span>
                      <span className="inline-flex items-center border border-ink/10 bg-beige px-3 py-1 text-xs font-medium text-ink/70">
                        {role.location}
                      </span>
                    </div>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{role.description}</p>
                  </div>
                  <a
                    href={role.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 bg-deep-teal px-6 py-3 text-sm font-medium text-cream transition-all duration-300 hover:bg-deep-teal/90"
                  >
                    Apply on Wellfound
                    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                      <path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}