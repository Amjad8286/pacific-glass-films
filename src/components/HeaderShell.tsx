"use client";

import { useEffect, useState } from "react";

/**
 * The fixed header bar. Transparent over each page's dark hero, it turns
 * solid black glass once the page scrolls — and whenever the services menu is
 * open, so the menu never floats over page content with no ground behind it.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-tone="dark"
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 [&:has([data-menu-open])]:border-white/10 [&:has([data-menu-open])]:bg-ink ${
        scrolled
          ? "border-white/10 bg-ink/85 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      {children}
    </header>
  );
}
