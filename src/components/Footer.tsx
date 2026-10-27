import Link from "next/link";

const serviceLinks = [
  { label: "Decision Model Fine-Tuning", href: "/services/decision-model-training" },
  { label: "Public & Private Cloud Deployment", href: "/services/cloud-deployment" },
  { label: "Process Automation & AI Agents", href: "/services/ai-agents" },
  { label: "Full-Stack AI Ownership", href: "/services/full-stack-ownership" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Industries", href: "/industries" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact-us" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-cream py-16">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          {/* Logo + description */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                className="text-deep-teal"
              >
                <rect x="4" y="4" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.3" />
                <rect x="18" y="4" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.6" />
                <rect x="4" y="18" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.6" />
                <rect x="18" y="18" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
              <span className="font-display text-base font-bold tracking-tight text-ink">
                Agile Intelligency
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              Fine-tuned decision models deployed on your infrastructure.
              You own the models, the training pipeline, and the inference
              stack. Zero cloud-provider lock-in.
            </p>
            <a
              href="mailto:hello@agileintelligency.com"
              className="mt-3 inline-block text-sm font-medium text-teal-ink transition-colors hover:text-teal"
            >
              hello@agileintelligency.com
            </a>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            {/* Service links */}
            <nav className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink/60 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Company links */}
            <nav className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-wider text-slate">
                Company
              </p>
              {companyLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink/60 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/8 pt-8">
          <p className="text-xs text-ink/40">
            &copy; {new Date().getFullYear()} Agile Intelligency
          </p>
          <nav className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-ink/40 transition-colors hover:text-ink/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
