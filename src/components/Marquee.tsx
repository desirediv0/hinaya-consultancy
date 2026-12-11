const items = [
  "Change of Land Use",
  "Building Plan",
  "Consent to Establish",
  "Consent to Operate",
  "Fire NOC",
  "Factory Licence",
  "Capital Subsidy",
  "SGST Reimbursement",
  "Project Reports",
  "CGTMSE Loans",
  "Industrial Insurance",
  "Udyam & GST",
  "Occupation Certificate",
  "Waste Authorisation",
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-2xl tracking-tight md:text-3xl">{t}</span>
          <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-saffron" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden border-y border-ink bg-ink py-5 text-paper">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
