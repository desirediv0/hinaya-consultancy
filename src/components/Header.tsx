"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-x pt-3 md:pt-4">
        <div
          className={`flex items-center justify-between rounded-full border px-3 py-2 pl-4 transition-all duration-300 md:pl-5 ${
            scrolled || open
              ? "border-line bg-paper/85 shadow-[0_10px_40px_-20px_rgb(11_26_20/0.35)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link href="/" aria-label="Hinaya Consultancy home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.94rem] transition-colors ${
                  isActive(l.href) ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:text-forest xl:flex"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <Link href="/contact" className="btn btn-dark hidden !py-1.5 text-sm sm:inline-flex">
              <span>Discuss your project</span>
              <span className="btn-icon !h-8 !w-8">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.75rem] origin-top bg-paper transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-x flex h-full flex-col justify-between pb-8 pt-6">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-baseline justify-between border-b border-line py-4 font-display text-4xl tracking-tight ${
                  isActive(l.href) ? "text-forest-3 italic" : "text-ink"
                }`}
              >
                {l.label}
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </Link>
            ))}
          </nav>
          <div className="space-y-3 text-sm">
            <a href={site.phoneHref} className="flex items-center gap-2 font-medium">
              <Phone className="h-4 w-4" /> {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="block text-muted">
              {site.email}
            </a>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-dark mt-2 w-full justify-between">
              <span>Discuss your project</span>
              <span className="btn-icon">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
