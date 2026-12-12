"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PillarId } from "@/lib/site";
import { ArrowIcon, ChevronDownIcon, PillarIcon, WhatsAppIcon } from "@/components/Icons";

export type MenuGroup = {
  id: PillarId;
  name: string;
  problem: string;
  services: { slug: string; name: string }[];
};

/** Opening waits this long, so a pointer passing over "Services" on its way
 *  elsewhere doesn't flash the menu; closing waits so a diagonal move from the
 *  trigger into the panel doesn't drop it. */
const OPEN_DELAY = 80;
const CLOSE_DELAY = 160;

/**
 * Primary navigation from lg up. "Services" is a link to /services plus a
 * separate disclosure button for the menu, so the link still works with one
 * click and keyboard users can open the menu without leaving the page.
 */
export function DesktopNav({
  items,
  groups,
  quoteHref,
}: {
  items: { href: string; label: string }[];
  groups: MenuGroup[];
  quoteHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLLIElement>(null);

  const schedule = useCallback((next: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), next ? OPEN_DELAY : CLOSE_DELAY);
  }, []);

  // A new page closes the menu.
  useEffect(() => {
    clearTimeout(timer.current);
    setOpen(false);
  }, [pathname]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) =>
          item.href === "/services" ? (
            <li
              key={item.href}
              ref={wrapRef}
              className="flex items-center"
              data-menu-open={open || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false)}
              // Tabbing out of the menu closes it. A null relatedTarget is a
              // pointer press (Safari doesn't focus links on click), which the
              // outside-press listener handles — closing here would hide the
              // panel before the click on its link lands.
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (next && !e.currentTarget.contains(next)) setOpen(false);
              }}
            >
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="nav-link pr-1.5"
              >
                {item.label}
              </Link>
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={open}
                aria-controls="services-menu"
                aria-label="Services menu"
                onClick={() => {
                  clearTimeout(timer.current);
                  setOpen((v) => !v);
                }}
                className="-ml-1 flex h-8 w-7 items-center justify-center rounded-full text-ivory/70 transition-colors hover:text-gold-light"
              >
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180 text-gold-light" : ""}`}
                />
              </button>

              {/* Positioned against the fixed <header>, so it spans the full width. */}
              <div
                id="services-menu"
                hidden={!open}
                className="absolute inset-x-0 top-full border-y border-white/10 bg-ink/95 backdrop-blur-xl"
              >
                <div className="mx-auto grid max-w-page animate-slide-down gap-x-8 gap-y-9 px-8 py-10 lg:grid-cols-[repeat(3,minmax(0,1fr))_15rem]">
                  {groups.map((g) => (
                    <div key={g.id}>
                      <Link
                        href={`/services#${g.id}`}
                        className="group flex items-center gap-3 rounded-lg"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors group-hover:border-gold-light group-hover:bg-gold/10">
                          <PillarIcon id={g.id} className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-display text-[0.9375rem] font-semibold text-ivory transition-colors group-hover:text-gold-light">
                            {g.name}
                          </span>
                          <span className="block text-xs text-ivory-muted">{g.problem}</span>
                        </span>
                      </Link>
                      <ul className="mt-3 space-y-0.5 border-l border-white/10 pl-[1.625rem] ml-5">
                        {g.services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                              className="block rounded py-1 text-sm text-ivory-body transition-colors hover:text-gold-light aria-[current=page]:text-gold-light"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="card-dark row-span-2 flex flex-col justify-between gap-6 p-6 lg:col-start-4 lg:row-start-1">
                    <div>
                      <p className="eyebrow">Not sure which?</p>
                      <p className="mt-4 font-display text-lg font-semibold leading-snug text-ivory">
                        Tell us the problem. We&apos;ll match the film to the glass.
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                        Free site visit and a written quote, anywhere we cover.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm">
                        <WhatsAppIcon className="h-4 w-4" />
                        Ask on WhatsApp
                      </a>
                      <Link href="/services" className="link-arrow justify-center py-2">
                        All services <ArrowIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
