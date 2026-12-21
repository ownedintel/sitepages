const industries = [
  {
    id: "ind-insurance",
    name: "Insurance",
    scenarios: [
      "Route policyholder inquiries and complaints to the right team or auto-resolve using your claims history and customer context",
      "Decide how to route and prioritize each claim using your historical settlement patterns and adjuster workloads",
      "Flag or escalate suspicious claims in real time based on your proprietary fraud indicators",
      "Approve, refer, or decline underwriting applications using your actuarial tables and loss history",
      "Decide which policyholders to target for renewal offers based on your retention and lapse data",
    ],
  },
  {
    id: "ind-manufacturing",
    name: "Manufacturing",
    scenarios: [
      "Decide whether to escalate or auto-resolve supplier and partner support tickets using your SLA terms and issue history",
      "Decide how much to reorder and when to replenish inventory based on your demand signals and supplier lead times",
      "Trigger maintenance work orders before failure using your equipment sensor telemetry and downtime history",
      "Accept or reject units on the line using your defect taxonomy and quality inspection data",
      "Allocate production runs across shifts and plants based on your capacity constraints and order priority",
    ],
  },
  {
    id: "ind-retail",
    name: "Retail",
    scenarios: [
      "Approve refunds, exchanges, or credits instantly based on your return policies, order history, and customer lifetime value",
      "Set and adjust prices in real time based on your inventory levels, competitor signals, and margin targets",
      "Decide when to mark down and by how much using your sell-through curves and seasonal patterns",
      "Decide which promotions to run and for whom using your customer purchase history and response data",
      "Trigger reorder quantities and timing based on your point-of-sale velocity and warehouse lead times",
    ],
  },
  {
    id: "ind-finance",
    name: "Finance",
    scenarios: [
      "Route account holder requests to the right resolution path or auto-approve using your customer tier, risk profile, and interaction history",
      "Approve, conditionally approve, or decline credit applications using your portfolio's default and recovery data",
      "Block or flag transactions in real time based on your customer behavior patterns and fraud indicators",
      "Set loan terms and pricing tiers using your underwriting criteria and historical performance data",
      "Determine which filings to escalate for review using your regulatory requirements and past audit findings",
    ],
  },
  {
    id: "ind-telecom",
    name: "Telecommunications",
    scenarios: [
      "Route subscriber complaints and service requests to the right resolution path or auto-resolve using your CRM data and issue taxonomy",
      "Decide which at-risk subscribers to target with retention offers based on your churn signals and customer lifetime value",
      "Allocate network capacity and prioritize traffic in real time based on your usage patterns and SLA tiers",
      "Approve or deny service upgrades, credit adjustments, and plan changes using your subscriber history and margin rules",
      "Dispatch field technicians or trigger remote fixes for network faults based on your outage data and equipment diagnostics",
    ],
  },
  {
    id: "ind-logistics",
    name: "Logistics & Transportation",
    scenarios: [
      "Route shipper inquiries and exception requests to the right ops team or auto-resolve using your shipment data and SLA rules",
      "Select the optimal carrier and service level for each shipment based on your lane costs, transit times, and performance history",
      "Decide when to consolidate, split, or reroute loads based on your warehouse capacity and delivery commitments",
      "Allocate inbound freight to dock doors and warehouse slots using your facility layout and pick-path efficiency data",
      "Trigger proactive customer notifications or intervention when delivery risk scores breach your on-time thresholds",
    ],
  },
];

export default function Industries({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="industries" className="border-t border-ink/8 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-8 lg:px-12">
        {!hideHeader && (
          <div className="reveal">
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink">
              <span
                aria-hidden
                className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal"
              />
              Industries
            </p>
            <h2 className="font-display text-h2 text-ink mt-5 max-w-[28ch]">
              Decision models for every regulated, data-rich industry.
            </h2>
            <p className="mt-4 max-w-[62ch] text-[0.95rem] text-ink/60">
              Fine-tuned on your proprietary data. Deployed on your infrastructure. Owned by you.
            </p>
          </div>
        )}

        {/* Industry cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <div
              key={ind.name}
              id={ind.id}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} scroll-mt-24 flex flex-col rounded-none border border-ink/10 bg-paper p-8 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_24px_60px_-32px_rgba(10,60,60,0.2)]`}
            >
              <h3 className="font-display text-h3 text-ink">{ind.name}</h3>
              <ul className="mt-5 flex-1 space-y-3">
                {ind.scenarios.map((scenario, j) => (
                  <li key={j} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal/50" />
                    {scenario}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
