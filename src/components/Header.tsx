"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 md:-top-10">
      {/* Top contact bar */}
      <div className="hidden bg-navy-900 text-[0.82rem] text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold">
              <Phone className="h-3.5 w-3.5 text-gold" /> {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="flex items-center gap-2 hover:text-gold">
              <Mail className="h-3.5 w-3.5 text-gold" /> {site.email}
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <MapPin className="h-3.5 w-3.5 text-gold" /> Sector 102, Gurugram, Haryana
            </span>
          </div>
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold" /> {site.hours}
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`relative border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-transparent shadow-[0_6px_24px_-12px_rgb(6_28_58/0.25)]" : "border-line"
        }`}
      >
        <div className="container-x flex h-[4.75rem] items-center justify-between">
          <Link href="/" aria-label="Hinaya Consultancy home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden h-full items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative flex h-full items-center px-4 font-heading text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:rounded-t after:bg-gold after:transition-transform ${
                  isActive(l.href)
                    ? "text-navy-700 after:scale-x-100"
                    : "text-body hover:text-navy-700 after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-gold hidden sm:inline-flex">
              Request a Callback
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-md bg-navy-700 text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] border-t border-line bg-white transition-opacity duration-200 lg:hidden ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          <div className="container-x flex h-full flex-col justify-between overflow-y-auto pb-8 pt-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-line py-4 font-heading text-lg font-medium ${
                    isActive(l.href) ? "text-navy-700" : "text-body"
                  }`}
                >
                  {isActive(l.href) ? <span className="mr-3 inline-block h-2 w-2 rounded-full bg-gold" /> : null}
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 space-y-3 rounded-lg bg-navy-50 p-5 text-sm">
              <a href={site.phoneHref} className="flex items-center gap-2 font-semibold text-navy-800">
                <Phone className="h-4 w-4 text-gold-600" /> {site.phoneDisplay}
              </a>
              <a href={site.emailHref} className="flex items-center gap-2 text-muted">
                <Mail className="h-4 w-4 text-gold-600" /> {site.email}
              </a>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-gold mt-2 w-full">
                Request a Callback
              </Link>
            </div>
          </div>
        </div>
      </div>

    </header>
  );
}
