import Link from "next/link";
import IsometricGrid from "./IsometricGrid";

const serviceLinks = [
  { label: "Model Fine-Tuning", href: "/services/decision-model-training" },
  { label: "Cloud Deployment", href: "/services/cloud-deployment" },
  { label: "Process Automation & AI Agents", href: "/services/ai-agents" },
  { label: "Full-Stack Ownership", href: "/services/full-stack-ownership" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Desktop canvas -- behind text, full bleed */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <IsometricGrid className="h-full w-full" />
        {/* Gradient fade so left-side text stays readable */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, var(--color-cream) 6%, rgba(250,248,244,0.8) 32%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="flex max-w-3xl flex-col justify-center py-20 lg:min-h-[90vh] lg:py-28">
          <h1 className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.025em] text-ink mt-8 reveal">
            <span className="block">Decision Models</span>
            <span className="block">for Enterprise Workflows</span>
            <span className="bg-deep-teal text-cream mt-2 inline-block px-4 py-1">
              Fine-tuned on Custom Data
            </span>
          </h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-ink/70 reveal reveal-delay-1">
            Agentic AI workflows are built to make decisions in real time. 
            Custom models fine-tuned on proprietary historical decisions data
            have higher accuracy, lower latency, run at a fraction of the cost, and are more secure than frontier models.
            We build, fine-tune, and deploy these
            models on your own infrastructure - public cloud, private cloud,
            or on-prem. You keep full ownership of the models, the training
            pipeline, and the inference stack.<br/> 
            No API bills. No PII leaks. No vendor lock-in.
          </p>
          <div className="mt-10 reveal reveal-delay-2">
            <Link
              href="/case-studies"
              className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink"
            >
              <span className="link-underline">See it in production</span>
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

          {/* Mobile canvas -- shown below text */}
          <div
            aria-hidden
            className="pointer-events-none relative mt-6 h-[300px] sm:h-[380px] lg:hidden"
          >
            <IsometricGrid className="h-full w-full" />
          </div>

          {/* Service links */}
          <ul className="reveal mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-6 text-sm text-slate reveal-delay-3">
            {serviceLinks.map((link, i) => (
              <li key={link.href} className="flex items-center gap-6">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="hidden h-1 w-1 bg-slate/50 sm:block"
                  />
                )}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-deep-teal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
