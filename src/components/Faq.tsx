import { Minus, Plus } from "lucide-react";

type Props = { items: { q: string; a: string }[] };

export function Faq({ items }: Props) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          className="group rounded-lg border border-line bg-white open:border-navy-200 open:shadow-sm"
          {...(i === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer items-center justify-between gap-6 px-5 py-4 text-left md:px-6">
            <span className="font-heading text-base font-semibold text-navy-900 md:text-[1.05rem]">{f.q}</span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-navy-50 text-navy-700 group-open:bg-navy-700 group-open:text-white">
              <Plus className="h-4 w-4 group-open:hidden" />
              <Minus className="hidden h-4 w-4 group-open:block" />
            </span>
          </summary>
          <p className="border-t border-line px-5 py-4 leading-relaxed text-muted md:px-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
