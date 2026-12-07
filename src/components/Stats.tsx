export default function Stats() {
  return (
    <section className="border-t border-ink/8 bg-beige py-20 lg:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="reveal">
          <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
            <span
              aria-hidden
              className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal"
            />
            By the numbers
          </p>
          <h2 className="font-display text-h2 text-ink mt-5 max-w-[22ch]">
            Results our clients own
          </h2>
          <p className="mt-4 text-[0.95rem] text-ink/60">
            Every figure comes from production deployments running on client-owned infrastructure.
          </p>
        </div>

        {/* Stats grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            value="12+"
            description="Decision models fine-tuned and deployed to client-owned infrastructure"
            delay={1}
          />
          <StatCard
            value="17%"
            description="Average improvement in decision accuracy over generic cloud APIs on client-specific tasks"
            link="/case-studies"
            linkLabel="Case studies"
            delay={2}
          />
          <StatCard
            value="79%"
            description="Average cost savings after moving from frontier APIs to hosted dedicated models"
            delay={3}
          />
          <StatCard
            value="100%"
            description="Of model weights, training code, and serving infrastructure owned by the client"
            delay={4}
          />
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  description,
  link,
  linkLabel,
  delay,
}: {
  value: string;
  description: string;
  link?: string;
  linkLabel?: string;
  delay: number;
}) {
  return (
    <div className={`reveal reveal-delay-${delay}`}>
      <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">
        {value}
      </p>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">
        {description}
      </p>
      {link && linkLabel && (
        <a
          href={link}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-teal-ink transition-colors hover:text-teal"
        >
          <span>{linkLabel}</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      )}
    </div>
  );
}
