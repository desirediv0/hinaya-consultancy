import type { Metadata } from "next";
import Image from "next/image";
import {
  Building,
  CircleCheck,
  Compass,
  Eye,
  Factory,
  Gem,
  Handshake,
  ListOrdered,
  Repeat,
  Rocket,
  Target,
  UserRoundCheck,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CtaBand";
import { PageBanner } from "@/components/PageBanner";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionTitle } from "@/components/SectionTitle";
import { images, services, site, totalServiceCount } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hinaya Consultancy is a Gurugram-based consultancy that brings land advisory, statutory approvals, subsidies, project finance and insurance under one accountable team.",
  alternates: { canonical: "/about" },
};

const mvv = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To help industrial businesses get their approvals, incentives and finance in place on time, with clear advice, honest timelines and no surprises.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the most trusted single-window consultancy for industrial projects in Haryana and the National Capital Region.",
  },
  {
    icon: Gem,
    title: "Our Commitment",
    text: "One accountable team for every file, written scope and fees before work begins, and support that continues after the first approval.",
  },
];

const values = [
  {
    icon: UserRoundCheck,
    title: "Ownership",
    text: "One named person answers for your file from start to finish. If something is running late, you know who to call.",
  },
  {
    icon: ListOrdered,
    title: "Right Sequence",
    text: "Approvals, loans and subsidies depend on each other. We plan the order before anything is filed.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Written scope and timelines. Our fee and government charges are always shown separately.",
  },
  {
    icon: Repeat,
    title: "Continuity",
    text: "Consents expire, claims recur and units expand. We stay with you after the first certificate is issued.",
  },
];

const clients = [
  { icon: Rocket, title: "First-Time Promoters", text: "Setting up a first unit and wanting the order of things right from day one." },
  { icon: Factory, title: "Growing MSMEs", text: "Adding capacity, machinery or a new product line, with the approvals that come with it." },
  { icon: Compass, title: "Established Manufacturers", text: "Running plants with renewals, claims and insurance to keep on track." },
  { icon: Building, title: "Developers & Landowners", text: "Planning industrial parks, warehouses, colonies or commercial projects." },
  { icon: Handshake, title: "CAs & Bankers", text: "Looking for a dependable partner on approvals and subsidies for their clients." },
];

export default function AboutPage() {
  const facts = [
    { k: "Office", v: "Sector 102, Gurugram" },
    { k: "Area of operation", v: "Haryana & NCR" },
    { k: "Service areas", v: String(services.length) },
    { k: "Services offered", v: `${Math.floor(totalServiceCount / 5) * 5}+` },
  ];

  return (
    <>
      <PageBanner
        title="About Us"
        crumb="About Us"
        image={images.bannerAbout}
        text="One accountable team for land, approvals, incentives, finance and insurance."
      />

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={images.aboutPage}
                alt="Consultant meeting with a client"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-4 -right-4 -z-10 hidden h-40 w-40 rounded-lg bg-gold/30 md:block" />
          </div>
          <div>
            <SectionTitle label="Who We Are" title="A Single Team for Your Entire Industrial Project" />
            <div className="prose-body mt-6 text-[1.02rem] leading-relaxed text-muted">
              <p>
                Setting up a unit means dealing with a dozen departments, a bank or two and an insurer. It should not
                take a dozen consultants as well. Hinaya Consultancy brings these disciplines together so your
                project moves forward as one.
              </p>
              <p>
                Industrial projects rarely go wrong on the big decisions. They slow down in the gaps, when the land
                adviser does not talk to the approvals consultant, or when the bank&apos;s questions reach the
                subsidy file months too late. Our team of finance and compliance professionals, liaison specialists,
                engineers and insurance advisers works on your file together.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {facts.map((f) => (
                <div key={f.k} className="rounded-lg border border-line bg-navy-50 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{f.k}</dt>
                  <dd className="mt-1 font-heading text-lg font-semibold text-navy-800">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <SectionTitle center label="Our Purpose" title="Mission, Vision & Commitment" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {mvv.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card card-hover border-t-4 !border-t-gold p-8 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy-700 text-gold">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            center
            label="Our Values"
            title="The Principles Behind Every Engagement"
            text="Simple to say and harder to keep. They are the reason clients stay with us beyond their first project."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card card-hover p-7">
                <span className="grid h-14 w-14 place-items-center rounded-md bg-gold-50 text-gold-600">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <SectionTitle
            center
            label="Our Process"
            title="From First Call to Final Renewal"
            text="The same six stages apply whether you need one licence or a complete greenfield project."
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle
              label="Our Clients"
              title="Who We Work With"
              text="Most of our clients are owner-run businesses. Many come to us through their chartered accountant or banker."
            />
            <p className="mt-6 flex gap-3 text-muted">
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              Office: {site.address.line1}, {site.address.line2}
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Talk to Our Team
            </ButtonLink>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {clients.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card card-hover flex gap-5 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-navy-700 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
