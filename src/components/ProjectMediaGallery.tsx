"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MediaLightbox, type LightboxItem } from "@/components/MediaLightbox";
import { ProjectCard } from "@/components/ProjectCard";
import { gridArea, packTiles, tileShape } from "@/lib/bento";
import { categorySlug } from "@/lib/slug";

export type GalleryItem = LightboxItem & {
  /** Width ÷ height of the still, read at build time. Sets the tile shape. */
  ratio: number;
};

const PAGE = 16;
const ALL = "All projects";
/** Column counts of the grid at its three widths: base, sm and lg. */
const COLUMNS = [2, 3, 4] as const;

/**
 * Filterable bento of project media. The filter is mirrored in the URL
 * (?type=frosted-glass-films), so home-page cards can link straight to a
 * category and a filtered view can be shared. Every item stays in the HTML —
 * those past the first page are only hidden — so all of it is crawlable.
 */
export function ProjectMediaGallery({
  items,
  categories,
  whatsapp,
  shortName,
}: {
  items: GalleryItem[];
  /** In display order; only categories that have items. */
  categories: string[];
  whatsapp: string;
  shortName: string;
}) {
  const [active, setActive] = useState<string>(ALL);
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  // Arriving with ?type= opens on that category.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    const match = categories.find((c) => categorySlug(c) === type);
    if (match) setActive(match);
  }, [categories]);

  // Keep the active chip in view: on a phone, a page opened on ?type= would
  // otherwise filter by a chip scrolled out of sight.
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !chip) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: Math.max(0, chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2),
      behavior: still ? "auto" : "smooth",
    });
  }, [active]);

  const filtered = useMemo(
    () => (active === ALL ? items : items.filter((i) => i.category === active)),
    [active, items],
  );

  // The shown tiles, packed for each column count (see lib/bento.ts). Each
  // tile carries the three areas as variables; globals.css picks one per width.
  const areas = useMemo(() => {
    const shapes = filtered.slice(0, limit).map((i) => tileShape(i.ratio));
    const packed = COLUMNS.map((n) => packTiles(shapes, n));
    return shapes.map(
      (_, i) =>
        Object.fromEntries(COLUMNS.map((n, k) => [`--area-${n}`, gridArea(packed[k][i])])) as CSSProperties,
    );
  }, [filtered, limit]);

  const choose = (category: string) => {
    setActive(category);
    setLimit(PAGE);
    setSelected(null);
    const url = new URL(window.location.href);
    if (category === ALL) url.searchParams.delete("type");
    else url.searchParams.set("type", categorySlug(category));
    window.history.replaceState(window.history.state, "", url);
  };

  const close = () => {
    setSelected(null);
    openerRef.current?.focus();
    openerRef.current = null;
  };

  const showMore = () => {
    const firstNew = limit;
    setLimit((n) => n + PAGE);
    // Move focus to the first newly shown tile, so keyboard users carry on
    // from where the list grew rather than back at the button.
    requestAnimationFrame(() => {
      gridRef.current?.querySelectorAll<HTMLElement>("[data-tile] button")[firstNew]?.focus();
    });
  };

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const i of items) map.set(i.category, (map.get(i.category) ?? 0) + 1);
    return map;
  }, [items]);

  return (
    <>
      {/* Sticky under the fixed header while the grid scrolls. */}
      <div className="sticky top-[var(--header-h)] z-20 -mx-5 border-b border-paper-line bg-paper/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        {/* The right edge fades to show the row scrolls; the extra end padding
            lets the last chip scroll clear of the fade. */}
        <div
          ref={chipsRef}
          role="group"
          aria-label="Filter projects by type"
          className="no-scrollbar relative -mx-1 flex gap-2 overflow-x-auto py-1 pl-1 pr-10 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)]"
        >
          {[ALL, ...categories].map((c) => {
            const on = active === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => choose(c)}
                className={`inline-flex min-h-[2.5rem] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                  on
                    ? "border-ink bg-ink text-ivory"
                    : "border-paper-line bg-white text-ink-body hover:border-gold-deep hover:text-gold-deep"
                }`}
              >
                {c}
                <span className={`font-mono text-[0.6875rem] ${on ? "text-gold-light" : "text-ink-muted"}`}>
                  {c === ALL ? items.length : counts.get(c)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-muted" aria-live="polite">
        Showing {Math.min(limit, filtered.length)} of {filtered.length}
        {active !== ALL ? ` · ${active}` : " projects"}
      </p>

      <div
        ref={gridRef}
        className="bento mt-5 grid auto-rows-[118px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[168px] lg:grid-cols-4"
      >
        {filtered.map((item, index) => (
          <div
            key={item.src}
            data-tile
            hidden={index >= limit}
            style={areas[index]}
          >
            <ProjectCard
              item={item}
              onOpen={(el) => {
                openerRef.current = el;
                setSelected(index);
              }}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
              className="h-full w-full"
            />
          </div>
        ))}
      </div>

      {filtered.length > limit && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={showMore} className="btn-ghost">
            Show {Math.min(PAGE, filtered.length - limit)} more
            <span className="font-mono text-xs text-ink-muted">
              {limit} / {filtered.length}
            </span>
          </button>
        </div>
      )}

      {selected !== null && (
        <MediaLightbox
          items={filtered}
          index={selected}
          onNavigate={setSelected}
          onClose={close}
          whatsapp={whatsapp}
          shortName={shortName}
        />
      )}
    </>
  );
}
