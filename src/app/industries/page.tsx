import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Approvals, subsidies and finance support for food processing, engineering and auto components, warehousing, pharma and chemicals, textiles, electronics, recycling and real estate projects in Haryana.",
  alternates: { canonical: "/industries" },
};

const projectTypes = [
  {
    title: "Greenfield units",
    text: "A new plant on new land. The full sequence, from land check and CLU to CTO, financing and the first subsidy claim.",
  },
  {
    title: "Expansions",
    text: "More capacity, new machinery or a new product line. Consent and licence amendments, expansion incentives and top-up funding.",
  },
  {
    title: "Acquired or leased units",
    text: "Taking over an existing facility. We check what's valid, what's transferable and what has to be applied for again.",
  },
  {
    title: "Warehouses & commercial sites",
    text: "Logistics parks, cold chains and commercial buildings. Land use, building plans, fire safety and road access.",
  },
  {
    title: "Land & colony development",
    text: "Industrial, commercial and residential plotted colonies, from feasibility through to licence.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow="Industries"
        title={
          <>
            Different sectors, <em>different</em> paperwork.
          </>
        }
        text="A dairy needs different consents from a warehouse, and a garment exporter qualifies for different incentives from a recycling plant. Here's where we usually work, and what we usually handle."
      />

      <section className="container-x pb-24 md:pb-32">
        <ul className="grid gap-4 md:grid-cols-2">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            const featured = i === 0 || i === 3 || i === 4 || i === 7;
            return (
              <li
                key={ind.slug}
                id={ind.slug}
                className={`reveal card-lift group relative scroll-mt-32 overflow-hidden rounded-[1.75rem] p-7 md:p-10 ${
                  featured ? "on-dark bg-forest text-paper" : "border border-line bg-paper-2"
                }`}
              >
                {featured ? <div className="blueprint-light absolute inset-0" aria-hidden="true" /> : null}
                <div className="relative flex items-start justify-between">
                  <span
                    className={`grid h-16 w-16 place-items-center rounded-2xl ${
                      featured ? "bg-saffron text-ink" : "bg-forest text-paper"
                    }`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={1.6} />
                  </span>
                  <span className={`font-mono text-xs ${featured ? "text-paper/50" : "text-muted"}`}>
                    {String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="display relative mt-12 text-3xl md:text-[2.6rem]">{ind.name}</h2>
                <p className={`relative mt-3 max-w-md leading-relaxed ${featured ? "text-paper/70" : "text-ink-2"}`}>
                  {ind.blurb}
                </p>
                <div className={`relative mt-8 border-t pt-6 ${featured ? "border-line-light" : "border-line"}`}>
                  <p
                    className={`font-mono text-[0.65rem] uppercase tracking-[0.2em] ${
                      featured ? "text-mint/70" : "text-muted"
                    }`}
                  >
                    What we usually handle
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {ind.focus.map((f) => (
                      <li
                        key={f}
                        className={`rounded-full px-3 py-1.5 text-sm ${
                          featured ? "bg-paper/10 text-paper" : "bg-paper text-ink-2"
                        }`}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`relative mt-8 inline-flex items-center gap-2 text-sm font-medium ${
                    featured ? "text-saffron" : "text-forest"
                  }`}
                >
                  <span className="link-underline">Discuss a project in this sector</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* PROJECT TYPES */}
      <section className="bg-paper-2 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Project types"
            title={
              <>
                Every kind of project, <em>at any stage.</em>
              </>
            }
            text="Whatever the sector, projects usually fall into one of these shapes. Each has its own approval path."
          />
          <ol className="mt-14 border-t border-ink/80">
            {projectTypes.map((p, i) => (
              <li
                key={p.title}
                className="reveal group grid gap-4 border-b border-line py-8 transition-colors md:grid-cols-12 md:items-baseline md:py-10"
              >
                <span className="display text-5xl text-forest-3/40 transition-colors group-hover:text-saffron-2 md:col-span-2 md:text-6xl">
                  0{i + 1}
                </span>
                <h3 className="display text-3xl md:col-span-4 md:text-4xl">{p.title}</h3>
                <p className="text-lg leading-relaxed text-ink-2 md:col-span-6">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Don&apos;t see your <em>sector?</em>
          </>
        }
        text="The lists above are where we work most often, not the limit of what we do. If your project needs approvals, funding or incentives, we'd like to hear about it."
      />
    </>
  );
}
