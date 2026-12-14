import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageBanner } from "@/components/PageBanner";
import { SectionTitle } from "@/components/SectionTitle";
import { images, industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Approvals, subsidies and finance support for food processing, engineering and auto components, warehousing, pharma and chemicals, textiles, electronics, recycling and real estate projects in Haryana.",
  alternates: { canonical: "/industries" },
};

const projectTypes = [
  {
    title: "Greenfield Units",
    text: "A new plant on new land: land check and CLU through to CTO, financing and the first subsidy claim.",
  },
  {
    title: "Expansions",
    text: "More capacity, new machinery or a new product line: consent amendments, expansion incentives and top-up funding.",
  },
  {
    title: "Acquired or Leased Units",
    text: "Taking over an existing facility: what is valid, what can be transferred and what must be applied for again.",
  },
  {
    title: "Warehouses & Commercial Sites",
    text: "Logistics parks, cold chains and commercial buildings: land use, building plans, fire safety and road access.",
  },
  {
    title: "Land & Colony Development",
    text: "Industrial, commercial and residential plotted colonies, from feasibility through to licence.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageBanner
        title="Industries We Serve"
        crumb="Industries"
        image={images.bannerIndustries}
        text="Different sectors need different consents and qualify for different incentives. Here is where we work most often."
      />

      <section className="section">
        <div className="container-x">
          <SectionTitle
            center
            label="Sectors"
            title="Sector Experience That Saves You Time"
            text="A dairy needs different consents from a warehouse, and a garment exporter qualifies for different incentives from a recycling plant."
          />
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <li key={ind.slug} id={ind.slug} className="card card-hover scroll-mt-28 overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={ind.image}
                      alt={ind.name}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
                    <span className="absolute bottom-4 left-6 grid h-14 w-14 place-items-center rounded-md bg-gold text-navy-900 shadow-lg">
                      <Icon className="h-7 w-7" />
                    </span>
                  </div>
                  <div className="p-6 md:p-8">
                    <h2 className="text-2xl font-semibold">{ind.name}</h2>
                    <p className="mt-2 leading-relaxed text-muted">{ind.blurb}</p>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-gold-600">
                      Key services for this sector
                    </p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {ind.focus.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-[0.95rem] text-body">
                          <CircleCheck className="h-4 w-4 shrink-0 text-navy-600" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy-700 hover:text-gold-600"
                    >
                      Discuss Your Project <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-navy-50">
        <div className="container-x">
          <SectionTitle
            center
            label="Project Types"
            title="Every Kind of Project, at Any Stage"
            text="Whatever the sector, most projects fall into one of these categories. Each has its own approval path."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectTypes.map((p, i) => (
              <li key={p.title} className="card card-hover flex gap-5 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-navy-700 font-heading font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-lg bg-navy-700 p-6 text-white">
              <h3 className="text-lg font-semibold !text-white">Don&apos;t see your sector?</h3>
              <p className="mt-1.5 leading-relaxed text-white/75">
                These are the sectors we work in most often, not the limit of what we do.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-semibold text-gold"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
