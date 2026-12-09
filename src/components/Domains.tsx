import Link from "next/link";

const services = [
  {
    eyebrow: "Decision Model Fine-Tuning",
    title: "Your data already knows the answer",
    description:
      "Generic APIs average the entire internet. Your pricing, your risk tolerances, your edge cases aren't average. We train models on the decisions your team has actually made, so the model learns what good looks like in your context.",
    link: "/services/decision-model-training",
    linkLabel: "Model fine-tuning",
  },
  {
    eyebrow: "Public & Private Cloud Deployment",
    title: "Runs where your compliance team says it should",
    description:
      "Some clients want AWS. Some need air-gapped servers on a factory floor. We deploy to whatever infrastructure fits your security and compliance requirements, and handle the GPU stack so your team doesn't have to.",
    link: "/services/cloud-deployment",
    linkLabel: "Cloud deployment",
  },
  {
    eyebrow: "Business AI Agents",
    title: "Automation that starts with understanding",
    description:
      "Before building anything, we figure out which of your workflows are worth automating and which aren't. Then we build agents that actually do the work — using fine-tuned models where precision matters and off-the-shelf APIs where it doesn't.",
    link: "/services/ai-agents",
    linkLabel: "Business agents",
  },

];

export default function Domains() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="reveal">
          <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
            <span
              aria-hidden
              className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal"
            />
            What we do
          </p>
          <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">
            Three services. One principle: you own it.
          </h2>
        </div>

        {/* Service cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.eyebrow}
              className={`reveal reveal-delay-${i + 1} group flex flex-col`}
            >
              <div className="flex flex-1 flex-col rounded-none border border-ink/10 bg-paper p-8 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_24px_60px_-32px_rgba(10,60,60,0.2)]">
                <p className="text-eyebrow font-medium uppercase text-teal-ink">
                  {service.eyebrow}
                </p>
                <h3 className="font-display text-h3 text-ink mt-5">
                  {service.title}
                </h3>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink/70">
                  {service.description}
                </p>
                <div className="mt-8">
                  <Link
                    href={service.link}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-teal-ink"
                  >
                    <span className="link-underline">{service.linkLabel}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
