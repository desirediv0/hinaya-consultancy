import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageBanner } from "@/components/PageBanner";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${site.phoneDisplay}, email ${site.email} or visit Hinaya Consultancy at Satya The Hive, Sector 102, Gurugram, Haryana.`,
  alternates: { canonical: "/contact" },
};

const checklist = [
  "Site location: district, village or sector, and khasra number if available",
  "What you plan to manufacture, store or sell",
  "Approximate investment in land, building and machinery",
  "Approvals and registrations you already hold",
  "Any objection letters or pending applications",
];

export default function ContactPage() {
  const boxes = [
    { icon: Phone, title: "Call Us", lines: [site.phoneDisplay], href: site.phoneHref },
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      lines: [site.phoneDisplay],
      href: `${site.whatsappHref}?text=${encodeURIComponent("Hello Hinaya Consultancy, I'd like to discuss my project.")}`,
      external: true,
    },
    { icon: Mail, title: "Email Us", lines: [site.email], href: site.emailHref },
    {
      icon: MapPin,
      title: "Visit Us",
      lines: [site.address.line1, `${site.address.line2}, ${site.address.region} - ${site.address.postalCode}`],
      href: site.mapsLink,
      external: true,
    },
  ];

  return (
    <>
      <PageBanner
        title="Contact Us"
        crumb="Contact Us"
        image={images.bannerContact}
        text="Call, WhatsApp or visit our office in Gurugram. Or send us your details and our team will get back to you."
      />

      {/* CONTACT BOXES */}
      <section className="section pb-0 md:pb-0">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {boxes.map(({ icon: Icon, title, lines, href, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card card-hover group flex h-full flex-col items-center p-7 text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-navy-700 text-gold transition-colors group-hover:bg-gold group-hover:text-navy-900">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                  {lines.map((l) => (
                    <p key={l} className="mt-1 text-[0.95rem] leading-relaxed text-muted [overflow-wrap:anywhere]">
                      {l}
                    </p>
                  ))}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-line bg-white p-6 shadow-sm md:p-10 lg:col-span-7">
            <p className="label">Send an Enquiry</p>
            <h2 className="mt-3 text-3xl font-bold">Tell Us About Your Project</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Fill in the form below. A few details help us respond with useful advice rather than a generic reply.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg bg-navy-700 p-7 text-white md:p-8">
              <h2 className="text-xl font-semibold !text-white">Office Details</h2>
              <span className="mt-3 block h-[3px] w-12 bg-gold" />
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span className="leading-relaxed text-white/85">{site.address.full}</span>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <a href={site.phoneHref} className="text-white/85 hover:text-gold">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <a href={site.emailHref} className="break-all text-white/85 hover:text-gold">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-white/85">{site.hours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-line bg-navy-50 p-7 md:p-8">
              <h2 className="text-xl font-semibold">Before You Call</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                None of this is required, but having it ready helps us give you specific advice on the first call.
              </p>
              <ol className="mt-5 space-y-3">
                {checklist.map((c, i) => (
                  <li key={c} className="flex gap-3 text-[0.95rem] leading-snug text-body">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold font-heading text-xs font-bold text-navy-900">
                      {i + 1}
                    </span>
                    {c}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* MAP */}
      <section className="border-t border-line">
        <iframe
          title="Hinaya Consultancy office location on Google Maps"
          src={site.mapsEmbed}
          className="block h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
