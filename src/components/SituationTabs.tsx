"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";

const situations = [
  {
    label: "I'm about to buy land",
    title: "Before the registry, check what the land allows.",
    asks: [
      "Can I set up a factory on this plot?",
      "Will I need a CLU, and how long will it take?",
      "Does this location qualify for any incentives?",
    ],
    help: [
      "Zoning, road access and master plan check",
      "A list of the approvals the plot will need, in order",
      "Incentive zone and category check for your activity",
    ],
    cta: "Get the land checked",
  },
  {
    label: "I'm setting up a new unit",
    title: "Plan approvals, finance and subsidies together.",
    asks: [
      "Which approvals do I need before construction starts?",
      "How much can I borrow, and against what?",
      "Which subsidies can I claim once I start production?",
    ],
    help: [
      "An approval sequence from CLU through to CTO",
      "A bank-ready DPR and loan placement",
      "Subsidy eligibility documented before you invest",
    ],
    cta: "Plan my new unit",
  },
  {
    label: "I'm expanding or adding machinery",
    title: "Expansion has its own approvals, and its own incentives.",
    asks: [
      "Do my existing consents cover the added capacity?",
      "Is the new machinery eligible for a subsidy?",
      "Should I top up my loan or take a new one?",
    ],
    help: [
      "Amendments to CTE/CTO, factory licence and fire NOC",
      "Expansion incentive eligibility check",
      "Top-up, balance transfer or fresh term loan options",
    ],
    cta: "Discuss my expansion",
  },
  {
    label: "My unit is already running",
    title: "Keep renewals on time and claims moving.",
    asks: [
      "When do my consents and licences expire?",
      "Am I claiming everything I'm entitled to?",
      "Is my insurance still right for the plant as it is today?",
    ],
    help: [
      "A compliance calendar covering every licence",
      "A review of unclaimed incentives",
      "An insurance cover and sum-insured review",
    ],
    cta: "Review my compliance",
  },
  {
    label: "An approval is stuck",
    title: "Bring us the file. We'll find out where it's stuck.",
    asks: [
      "Why has my application been pending for months?",
      "How should I reply to this objection?",
      "Do I have to apply again from scratch?",
    ],
    help: [
      "A review of the file and every objection raised",
      "Corrected documents and a written reply",
      "Follow-up with the department until a decision",
    ],
    cta: "Get my file reviewed",
  },
  {
    label: "My subsidy hasn't been paid",
    title: "Claims usually stall for reasons that can be fixed.",
    asks: [
      "Why hasn't my claim been disbursed yet?",
      "Have I missed a deadline?",
      "What exactly did the department ask for?",
    ],
    help: [
      "A status check and gap analysis",
      "Complete, re-indexed claim documentation",
      "Follow-up until the amount is disbursed",
    ],
    cta: "Check my claim",
  },
];

export function SituationTabs() {
  const [active, setActive] = useState(0);
  const base = useId();
  const s = situations[active];

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + situations.length) % situations.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-label="Where is your project right now?"
        aria-orientation="vertical"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:col-span-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {situations.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.label}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`group flex shrink-0 items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:px-5 lg:py-4 ${
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-paper text-ink hover:border-ink/40"
              }`}
            >
              <span className={`font-mono text-xs ${selected ? "text-saffron" : "text-muted"}`}>0{i + 1}</span>
              <span className="whitespace-nowrap text-[0.98rem] font-medium lg:whitespace-normal lg:text-lg">
                {item.label}
              </span>
              <ArrowUpRight
                className={`ml-auto hidden h-4 w-4 transition-transform lg:block ${
                  selected ? "rotate-45 text-saffron" : "opacity-40 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper p-6 md:p-10 lg:col-span-7"
      >
        <div key={active} className="rise" style={{ animationDuration: "0.6s" }}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Situation 0{active + 1}</p>
          <h3 className="display mt-4 text-3xl md:text-[2.6rem]">{s.title}</h3>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-ink-2">
                <MessageCircle className="h-4 w-4 text-saffron-2" /> What you&apos;re probably asking
              </p>
              <ul className="mt-4 space-y-3">
                {s.asks.map((a) => (
                  <li key={a} className="rounded-xl bg-paper-2 px-4 py-3 text-[0.95rem] leading-snug text-ink-2">
                    &ldquo;{a}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-ink-2">
                <Check className="h-4 w-4 text-forest-3" /> What we do
              </p>
              <ul className="mt-4 space-y-3">
                {s.help.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.95rem] leading-snug">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest-3 text-paper">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link href="/contact" className="btn btn-dark mt-10">
            <span>{s.cta}</span>
            <span className="btn-icon">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
