import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${site.phoneDisplay}, email ${site.email} or visit Hinaya Consultancy at Satya The Hive, Sector 102, Gurugram, Haryana.`,
  alternates: { canonical: "/contact" },
};

const checklist = [
  "Where the site is: district, village or sector, and the khasra number if you have it",
  "What you plan to make, store or sell there",
  "A rough investment figure for land, building and machinery",
  "Approvals and registrations you already hold",
  "Any objection letters or applications that are pending",
];

export default function ContactPage() {
  const channels = [
    {
      icon: Phone,
      label: "Call us",
      value: site.phoneDisplay,
      href: site.phoneHref,
      note: "Talk to the team directly",
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: site.phoneDisplay,
      href: `${site.whatsappHref}?text=${encodeURIComponent("Hello Hinaya Consultancy, I'd like to discuss my project.")}`,
      note: "Send documents and photos easily",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: site.email,
      href: site.emailHref,
      note: "For detailed enquiries",
    },
  ];

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about your <em>project.</em>
          </>
        }
        text="Call, WhatsApp or visit the office. Or fill in the form, and the right person from our team will get back to you."
      />

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="reveal card-lift group flex items-center gap-5 rounded-[1.5rem] border border-line bg-paper p-6"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-paper transition-colors group-hover:bg-saffron group-hover:text-ink">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      {c.label}
                    </span>
                    <span className="mt-1 block break-all text-lg font-medium sm:text-xl">{c.value}</span>
                    <span className="block text-sm text-muted">{c.note}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:rotate-45 group-hover:text-ink" />
                </a>
              );
            })}

            <div className="reveal on-dark relative overflow-hidden rounded-[1.5rem] bg-forest p-7 text-paper">
              <div className="blueprint-light absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mint/70">
                  <MapPin className="h-3.5 w-3.5" /> Visit the office
                </p>
                <address className="mt-4 text-xl not-italic leading-relaxed">
                  {site.address.line1},
                  <br />
                  {site.address.line2}, {site.address.region} – {site.address.postalCode}
                </address>
                <p className="mt-5 flex items-center gap-2 text-sm text-paper/70">
                  <Clock className="h-4 w-4 text-saffron" /> {site.hours}
                </p>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent mt-6 !py-1.5 text-sm"
                >
                  <span>Get directions</span>
                  <span className="btn-icon !h-8 !w-8">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <div className="h-full rounded-[1.75rem] border border-line bg-paper-2 p-6 md:p-10">
              <p className="eyebrow">Enquiry form</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">Tell us where things stand.</h2>
              <p className="mt-3 max-w-lg leading-relaxed text-ink-2">
                A few details help us come back with something useful instead of a generic reply.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKLIST + MAP */}
      <section className="bg-paper-2 py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow">Before you call</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Have these <em>handy</em> if you can.
            </h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              None of it is mandatory, since we can start with just a conversation. But the more we know, the more
              specific we can be on the first call.
            </p>
            <ol className="mt-8 space-y-3">
              {checklist.map((c, i) => (
                <li key={c} className="flex gap-4 rounded-xl bg-paper p-4">
                  <span className="font-mono text-xs text-saffron-2">0{i + 1}</span>
                  <span className="leading-snug text-ink-2">{c}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal lg:col-span-7">
            <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[1.75rem] border border-line bg-paper">
              <iframe
                title="Hinaya Consultancy office location on Google Maps"
                src={site.mapsEmbed}
                className="absolute inset-0 h-full w-full grayscale-[0.35]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
