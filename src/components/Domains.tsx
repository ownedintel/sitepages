import Link from "next/link";

const services = [
  {
    eyebrow: "Decision Model Fine-Tuning",
    title: "Models trained on your data, for your decisions",
    description:
      "We take open-weight foundation models and fine-tune them on your proprietary data: pricing signals, demand curves, risk factors, operational telemetry. The result is a decision model that reflects how your business actually works, not a generic API endpoint that approximates it.",
    link: "/services/decision-model-training",
    linkLabel: "Model fine-tuning",
  },
  {
    eyebrow: "Public & Private Cloud Deployment",
    title: "Deployed wherever your data lives",
    description:
      "Every model we build ships to infrastructure you control: a managed cloud environment, your private VPC, your data center, or an air-gapped network. We stand up the full serving stack, from GPU orchestration to load balancing, optimized for your security and performance requirements.",
    link: "/services/cloud-deployment",
    linkLabel: "Cloud deployment",
  },
  {
    eyebrow: "Process Automation & AI Agents",
    title: "We audit your workflows, then automate them",
    description:
      "We start by mapping your operations to identify which decisions and workflows are high-volume, high-cost, and automatable. Then we build AI agents that execute them end-to-end: triaging tickets, processing claims, routing orders, and closing the loop without human intervention. Every agent runs on your infrastructure with full audit trails.",
    link: "/services/ai-agents",
    linkLabel: "Process automation",
  },
  {
    eyebrow: "Full-Stack AI Ownership",
    title: "No lock-in. No API rent. Yours forever.",
    description:
      "When we leave, you keep everything: model weights, training code, evaluation harnesses, deployment manifests. Your team can retrain, extend, and serve the models without calling us or paying a cloud provider for inference. That is the moat.",
    link: "/services/full-stack-ownership",
    linkLabel: "Full-stack ownership",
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
            Four pillars of independence
          </p>
          <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">
            How we deliver sovereign AI.
          </h2>
        </div>

        {/* Service cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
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
