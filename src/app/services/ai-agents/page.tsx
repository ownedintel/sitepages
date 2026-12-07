import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Business AI Agents | Agile Intelligency",
  description: "We audit your enterprise workflows, identify what to automate, and build AI agents that execute end-to-end — powered by custom decision models or frontier APIs, whichever fits the task.",
};

const capabilities = [
  { title: "Process audit and automation roadmap", desc: "Before we write a line of code, we map your operations end-to-end: where decisions happen, who makes them, how long they take, and what they cost. We identify which workflows are high-volume, rule-driven, and automatable — and which ones need human judgment. You get a prioritized roadmap ranked by impact and feasibility." },
  { title: "Multi-step workflow orchestration", desc: "Real enterprise workflows are not single-turn prompts. We build agents that execute multi-step processes: reading incoming data, classifying it, making a decision, taking an action, verifying the outcome, and escalating when confidence is low. Each step is auditable and each decision is traceable." },
  { title: "Human-in-the-loop escalation", desc: "Not every decision should be fully autonomous. We design configurable guardrails: confidence thresholds, dollar-value limits, exception categories, and regulatory triggers that route edge cases to human reviewers. The agent handles the volume; your team handles the judgment calls." },
  { title: "Right model for the job", desc: "Not every task needs a custom model, and not every task should rely on a generic API. We match each step in the workflow to the right intelligence layer: fine-tuned decision models where domain accuracy matters, frontier APIs where general reasoning is sufficient, and deterministic logic where AI is overkill. You get the best economics and accuracy at every node." },
  { title: "Tool and system integration", desc: "Agents are only useful if they can act on your systems. We integrate with your CRM, ERP, ticketing platform, database, and internal APIs so the agent can read data, write updates, trigger workflows, and close the loop without manual intervention." },
  { title: "Flexible deployment", desc: "Agents can run entirely on your infrastructure — public cloud, private VPC, or on-prem — for full data control. When frontier APIs are part of the architecture, we design the data flow so only the minimum necessary context leaves your perimeter, with clear boundaries between what stays local and what calls an external endpoint." },
];

const stats = [
  { value: "80%", label: "of routine decisions handled autonomously without human intervention" },
  { value: "Minutes", label: "to process workflows that previously took hours of manual effort" },
  { value: "100%", label: "of agent logic, orchestration code, and integration layer owned by the client" },
];

export default function AIAgentsPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate reveal">
            <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          </nav>
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink reveal">Business agents that actually run your workflows</h1>
            <p className="mt-8 text-lg leading-relaxed text-ink/70 reveal reveal-delay-1">
              Most companies know they have workflows that should be automated. Few know which ones, in what order, or what intelligence layer each step needs. We start there.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink/70 reveal reveal-delay-2">
              Agile Intelligency maps your operations, identifies the highest-impact automation targets, and builds AI agents that execute end-to-end. Each agent is powered by the right mix of custom decision models and frontier APIs — fine-tuned models where domain precision matters, general-purpose models where broad reasoning is enough, and deterministic logic where AI is unnecessary.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-t border-ink/8 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Capabilities
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">What we deliver</h2>
            <p className="mt-4 text-[0.95rem] text-ink/60">From process audit to deployed agents ecosystem.</p>
          </div>
          <div className="mt-16 space-y-8">
            {capabilities.map((cap, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} border border-ink/10 bg-paper p-8`}>
                <h3 className="font-display text-h3 text-ink">{cap.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="bg-beige py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Impact
            </p>
            <h2 className="font-display text-h2 text-ink mt-5">What autonomous agents deliver</h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 3)}`}>
                <p className="font-display text-[2.6rem] leading-none tracking-tight text-teal">{s.value}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us which processes are slowing you down"
        description="In the first working session, we will audit your highest-volume workflows, identify which decisions can be fully automated, and design the agent architecture. If autonomous execution is not the right fit, we will tell you."
      />
    </PageLayout>
  );
}
