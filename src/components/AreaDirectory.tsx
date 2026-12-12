"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowIcon, PhoneIcon, SearchIcon } from "@/components/Icons";

export type DirectoryArea = {
  slug: string;
  name: string;
  blurb: string;
  /** Roads, annexes and official spellings the page also covers — shown. */
  covers: string[];
  /** PIN codes — searched, not shown. */
  terms: string[];
  /** The shop's own locality. */
  isBase: boolean;
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Every locality page by region, with a quick-find box that matches names,
 * the roads and annexes a page covers, and PIN codes. All links are in the
 * server HTML; the search only hides rows.
 */
export function AreaDirectory({
  regions,
  phone,
}: {
  regions: { name: string; areas: DirectoryArea[] }[];
  phone: { tel: string; display: string };
}) {
  const uid = useId();
  const [q, setQ] = useState("");
  const needle = norm(q);

  const matches = useMemo(() => {
    const set = new Set<string>();
    for (const r of regions)
      for (const a of r.areas)
        if (!needle || [a.name, ...a.covers, ...a.terms].some((t) => norm(t).includes(needle))) set.add(a.slug);
    return set;
  }, [regions, needle]);

  return (
    <div>
      <div className="mx-auto max-w-xl" data-reveal>
        <label htmlFor={`${uid}-q`} className="field-label text-center">
          Find your area
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
          <input
            id={`${uid}-q`}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Locality, road or PIN code — e.g. NIBM Road, 411014"
            autoComplete="off"
            aria-describedby={`${uid}-count`}
            className="field rounded-full !py-3.5 pl-12 shadow-card"
          />
        </div>
        <p id={`${uid}-count`} aria-live="polite" className="mt-3 text-center text-sm text-ink-muted">
          {needle
            ? matches.size === 0
              ? "No match on our list."
              : `${matches.size} area${matches.size === 1 ? "" : "s"} match.`
            : `${matches.size} areas across ${regions.length} regions.`}
        </p>
      </div>

      {matches.size === 0 ? (
        <div className="card mx-auto mt-10 max-w-xl p-8 text-center">
          <p className="heading-3">Not on the list?</p>
          <p className="mt-2 text-ink-muted">
            We may still cover it — call and ask, and we&apos;ll tell you straight away.
          </p>
          <a href={`tel:${phone.tel}`} className="btn-ink mt-6">
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            Call {phone.display}
          </a>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {regions.map((r, i) => {
            const shown = r.areas.filter((a) => matches.has(a.slug));
            return (
              <section key={r.name} hidden={shown.length === 0} aria-labelledby={`${uid}-r${i}`}>
                <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
                  <h3 id={`${uid}-r${i}`} className="font-display text-lg font-semibold text-ink">
                    {r.name}
                  </h3>
                  <span className="font-mono text-xs text-ink-muted">{String(r.areas.length).padStart(2, "0")}</span>
                </div>
                <ul className="mt-2">
                  {r.areas.map((a) => (
                    <li key={a.slug} hidden={!matches.has(a.slug)}>
                      <Link
                        href={`/areas/${a.slug}`}
                        className="group -mx-3 flex items-start justify-between gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-white"
                      >
                        <span>
                          <span className="flex items-center gap-2 font-display font-semibold text-ink transition-colors group-hover:text-gold-deep">
                            {a.name}
                            {a.isBase && (
                              <span className="tag gold-metal text-ink">Our base</span>
                            )}
                          </span>
                          <span className="mt-1 block text-sm leading-snug text-ink-muted">{a.blurb}</span>
                          {a.covers.length > 0 && (
                            <span className="mt-1.5 block text-xs text-ink-muted">
                              Also covers {a.covers.join(" · ")}
                            </span>
                          )}
                        </span>
                        <ArrowIcon className="mt-1 h-4 w-4 shrink-0 text-gold-deep opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
