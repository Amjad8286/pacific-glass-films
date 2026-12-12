"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PillarId } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon, PillarIcon, WhatsAppIcon } from "@/components/Icons";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * The only navigation below lg — most local-trade traffic is on phones, so it
 * is a full-height sheet rather than a dropdown, with the call and WhatsApp
 * actions and the full business name and address.
 *
 * The sheet is portalled to <body>: the header's backdrop-filter makes it the
 * containing block for fixed descendants, which would clip a fixed sheet
 * rendered inside it to the header bar.
 */
export function MobileNav({
  items,
  groups,
  logo,
  phone,
  quoteHref,
  name,
  address,
  hours,
}: {
  items: { href: string; label: string }[];
  groups: { id: PillarId; short: string }[];
  logo: React.ReactNode;
  phone: { tel: string; display: string };
  quoteHref: string;
  name: string;
  address: string;
  hours: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // A new page closes the sheet.
  useEffect(() => setOpen(false), [pathname]);

  // While open: lock the page behind, move focus in, Esc closes.
  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // Past lg the desktop nav takes over; never leave the page locked.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open, close]);

  // Keep Tab inside the sheet.
  const trapFocus = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !sheetRef.current) return;
    const nodes = Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="icon-btn lg:hidden"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-tone="dark"
            onKeyDown={trapFocus}
            className="fixed inset-0 z-[60] flex animate-fade-in flex-col overflow-y-auto overscroll-contain bg-ink text-ivory-body lg:hidden"
          >
            <span aria-hidden className="glow-field pointer-events-none fixed inset-0" />
            <span aria-hidden className="grain fixed" />

            <div className="relative flex h-[var(--header-h)] shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 sm:px-8">
              <Link href="/" aria-label={`${name} — home`} className="rounded-lg" onClick={() => setOpen(false)}>
                {logo}
              </Link>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close menu" className="icon-btn">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="relative flex-1 px-5 pb-10 pt-6 sm:px-8">
              <ul>
                {items.map((item, i) => (
                  <li
                    key={item.href}
                    className="animate-rise border-b border-white/[0.07]"
                    style={{ animationDelay: `${60 + i * 45}ms` }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-4 font-display text-[1.75rem] font-semibold tracking-[-0.01em] text-ivory transition-colors hover:text-gold-light aria-[current=page]:text-gold-light"
                    >
                      <span className="font-mono text-xs font-medium text-gold">{String(i + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-9">Services by need</p>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {groups.map((g) => (
                  <li key={g.id}>
                    <Link
                      href={`/services#${g.id}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[3rem] items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-ivory transition-colors hover:border-gold/60"
                    >
                      <PillarIcon id={g.id} className="h-5 w-5 shrink-0 text-gold-light" />
                      {g.short}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                <a href={`tel:${phone.tel}`} className="btn-on-dark">
                  <PhoneIcon className="h-4 w-4" />
                  Call {phone.display}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp a quote
                </a>
              </div>

              {/* The full name: the header wordmark carries only the short one. */}
              <p className="mt-8 text-sm leading-relaxed text-ivory-muted">
                <span className="font-medium text-ivory">{name}</span>
                <br />
                {address}
                <br />
                {hours}
              </p>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
