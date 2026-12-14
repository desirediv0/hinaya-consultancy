import { processSteps } from "@/lib/site";

export function ProcessSteps() {
  return (
    <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
      <span
        aria-hidden="true"
        className="absolute left-[8%] right-[8%] top-8 hidden border-t-2 border-dashed border-navy-200 lg:block"
      />
      {processSteps.map((s, i) => (
        <li key={s.title} className="relative text-center">
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-navy-700 font-heading text-lg font-bold text-white shadow-[0_0_0_2px_var(--color-navy-200)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
