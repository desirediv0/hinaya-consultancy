"use client";

import { useEffect } from "react";

/**
 * Clicking a link to the page you are already on (navbar, logo, footer, buttons)
 * scrolls back to the top, the way a normal website behaves. Next.js leaves the
 * scroll position untouched for same-URL navigations, so we handle it here.
 * Links with a #hash are left alone so in-page anchors still work.
 */
export function SamePageScrollTop() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;
      if (link.origin !== window.location.origin) return;
      if (link.hash || link.getAttribute("href")?.startsWith("#")) return;
      if (link.pathname !== window.location.pathname || link.search !== window.location.search) return;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
