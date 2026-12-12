"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements as they scroll into view (styles in
 * globals.css). Mounted once in the root layout; a MutationObserver picks up
 * the content of each new page after client-side navigation.
 *
 * Nothing is hidden until this has run, and anything already on screen is
 * marked revealed first, so content never flashes out and back in. Under
 * prefers-reduced-motion it does nothing and everything stays visible.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    const scan = (scope: ParentNode, revealVisible: boolean) => {
      scope.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => {
        if (revealVisible && inView(el)) el.setAttribute("data-revealed", "");
        else io.observe(el);
      });
    };

    scan(document, true);
    root.classList.add("reveal-ready");

    // Content added later — a new page after navigation, a "show more".
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]:not([data-revealed])")) io.observe(node);
          scan(node, false);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
