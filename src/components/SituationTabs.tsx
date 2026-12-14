"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, CircleCheck, CircleQuestionMark } from "lucide-react";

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
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + situations.length) % situations.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Where is your project right now?"
        aria-orientation="vertical"
        className="flex flex-col gap-2 lg:col-span-4"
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
              className={`flex items-center justify-between gap-4 rounded-md border px-5 py-4 text-left font-heading text-[0.98rem] font-medium transition-colors ${
                selected
                  ? "border-navy-700 bg-navy-700 text-white"
                  : "border-line bg-white text-navy-900 hover:border-navy-200 hover:bg-navy-50"
              }`}
            >
              {item.label}
              <ChevronRight className={`h-4 w-4 shrink-0 ${selected ? "text-gold" : "text-muted"}`} />
            </button>
          );
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="rounded-lg border border-line bg-white p-6 shadow-sm md:p-9 lg:col-span-8"
      >
        <h3 className="text-2xl font-bold md:text-[1.75rem]">{s.title}</h3>
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wide text-gold-600">
              <CircleQuestionMark className="h-4 w-4" /> Common questions
            </p>
            <ul className="mt-4 space-y-3">
              {s.asks.map((a) => (
                <li key={a} className="rounded-md border-l-4 border-gold bg-gold-50 px-4 py-3 text-[0.95rem] text-body">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wide text-navy-700">
              <CircleCheck className="h-4 w-4" /> How we help
            </p>
            <ul className="mt-4 space-y-3">
              {s.help.map((h) => (
                <li key={h} className="flex gap-3 text-[0.95rem] leading-snug">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/contact" className="btn btn-navy mt-9">
          {s.cta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
