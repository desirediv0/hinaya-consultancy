import { Plus } from "lucide-react";

type Props = { items: { q: string; a: string }[] };

export function Faq({ items }: Props) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => (
        <details key={f.q} className="group py-2" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left">
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <span className="text-lg font-medium md:text-xl">{f.q}</span>
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-paper">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pl-9 pr-14 leading-relaxed text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
