import Link from "next/link";
import { cacheLife } from "next/cache";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
    <footer className="on-dark relative overflow-hidden bg-ink text-paper">
      <div className="blueprint-light absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative pt-20 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-paper/65">
              Approvals, subsidies, project finance, insurance and registrations for industrial units in Haryana and
              the NCR, handled by one accountable team.
            </p>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-line-light px-4 py-2.5 text-sm transition-colors hover:border-saffron hover:text-saffron"
            >
              <WhatsAppIcon className="h-4 w-4" /> Message us on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mint/70">Company</p>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-paper/80 hover:text-paper">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mint/70">Services</p>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="link-underline text-paper/80 hover:text-paper">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mint/70">Reach us</p>
              <ul className="mt-5 space-y-4 text-[0.95rem] text-paper/80">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                  <a href={site.phoneHref} className="hover:text-paper">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                  <a href={site.emailHref} className="break-all hover:text-paper">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                  <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                    {site.address.full}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                  <span>{site.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-light py-6 text-sm text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Hinaya Consultancy. All rights reserved.</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em]">Gurugram · Haryana · India</p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="outline-text pointer-events-none relative mt-4 select-none text-center font-display text-[22vw] leading-[0.78] tracking-tighter"
      >
        Hinaya
      </div>
    </footer>
  );
}
