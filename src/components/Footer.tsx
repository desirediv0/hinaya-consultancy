import Link from "next/link";
import { cacheLife } from "next/cache";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, services, site } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="bg-navy-900 text-white/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
            Hinaya Consultancy helps industrial units in Haryana and the NCR with land checks, statutory approvals,
            government subsidies, project finance, insurance and registrations.
          </p>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#1f9e55] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#178a48]"
          >
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-white">Quick Links</h3>
          <span className="mt-3 block h-[2px] w-10 bg-gold" />
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex items-center gap-1.5 transition-colors hover:text-gold">
                  <ChevronRight className="h-3.5 w-3.5 text-gold" /> {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-base font-semibold text-white">Our Services</h3>
          <span className="mt-3 block h-[2px] w-10 bg-gold" />
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-gold" /> {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-base font-semibold text-white">Contact Us</h3>
          <span className="mt-3 block h-[2px] w-10 bg-gold" />
          <ul className="mt-6 space-y-4 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                {site.address.full}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <a href={site.phoneHref} className="hover:text-gold">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <a href={site.emailHref} className="break-all hover:text-gold">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {year} Hinaya Consultancy. All rights reserved.</p>
          <p>Gurugram, Haryana, India</p>
        </div>
      </div>
    </footer>
  );
}
