"use client";

import { useEffect, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";

const stages = [
  { name: "Land due diligence", dept: "In-house" },
  { name: "Change of Land Use", dept: "DTCP" },
  { name: "Building plan approval", dept: "DTCP" },
  { name: "Consent to Establish", dept: "HSPCB" },
  { name: "Term loan sanction", dept: "Bank" },
  { name: "Fire NOC", dept: "Fire Services" },
  { name: "Capital subsidy claim", dept: "Industries" },
];

export function FileTracker() {
  const [active, setActive] = useState(3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((a) => (a >= stages.length ? 1 : a + 1));
    }, 1900);
    return () => window.clearInterval(id);
  }, []);

  const done = Math.min(active, stages.length);
  const pct = Math.round((done / stages.length) * 100);
  const complete = active >= stages.length;

  return (
    <div className="relative">
      {/* folder tab */}
      <div className="absolute -top-7 left-6 rounded-t-xl border border-b-0 border-line bg-paper px-4 pb-2 pt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
        Sample file
      </div>
      <div className="relative rounded-[1.75rem] border border-line bg-paper p-5 shadow-[0_40px_80px_-40px_rgb(11_26_20/0.45)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">File no. HC/GGN/0247</p>
            <p className="mt-2 font-display text-2xl tracking-tight">Auto-components unit</p>
            <p className="text-sm text-muted">IMT Manesar · greenfield · 2.4 acres</p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              complete ? "bg-forest text-paper" : "bg-saffron/20 text-ink"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${complete ? "bg-mint" : "pulse-dot bg-saffron"}`} />
            {complete ? "Ready to operate" : "In progress"}
          </span>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-ink-2">
              <span className="font-semibold text-ink">{done}</span> of {stages.length} stages cleared
            </span>
            <span className="font-mono text-xs text-muted">{pct}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-forest-3 to-saffron transition-[width] duration-700 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <ol className="mt-6 space-y-1" aria-label="Approval stages">
          {stages.map((s, i) => {
            const state = i < active ? "done" : i === active ? "current" : "queued";
            return (
              <li
                key={s.name}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-500 ${
                  state === "current" ? "bg-paper-2" : ""
                }`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    state === "done"
                      ? "border-forest-3 bg-forest-3 text-paper"
                      : state === "current"
                        ? "border-saffron-2 text-saffron-2"
                        : "border-line text-transparent"
                  }`}
                >
                  {state === "done" ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : state === "current" ? (
                    <LoaderCircle className="h-3.5 w-3.5 animate-spin" strokeWidth={2.5} />
                  ) : null}
                </span>
                <span
                  className={`flex-1 text-[0.95rem] transition-colors ${
                    state === "queued" ? "text-muted" : "text-ink"
                  } ${state === "done" ? "line-through decoration-forest-3/40" : ""}`}
                >
                  {s.name}
                </span>
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">{s.dept}</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-line pt-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-mono text-xs text-paper">
              RM
            </span>
            <div className="leading-tight">
              <p className="text-sm font-medium">One relationship manager</p>
              <p className="text-xs text-muted">Weekly status on WhatsApp</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-line px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted sm:inline">
            Illustrative
          </span>
        </div>
      </div>
    </div>
  );
}
