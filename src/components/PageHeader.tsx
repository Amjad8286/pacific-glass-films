import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/Section";
import { ChevronRightIcon } from "@/components/Icons";

export type Crumb = { label: string; href?: string };

/** Visible trail. The BreadcrumbList JSON-LD is emitted separately by each page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ivory-muted">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRightIcon className="h-3 w-3 text-gold/70" />}
            {c.href ? (
              <Link href={c.href} className="transition-colors hover:text-gold-light">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ivory-body">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * The dark band that opens every inner page, sitting under the transparent
 * header. `aside` takes the right column on wide screens — a form, a panel,
 * a picture; `image` lays a darkened photograph behind the whole band.
 *
 * Nothing here animates in: the heading is usually the page's largest paint,
 * and fading it from zero would hold back Largest Contentful Paint.
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lede,
  actions,
  aside,
  asideClassName = "",
  image,
  align = "left",
  children,
}: {
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  /** On the aside's grid cell, e.g. `hidden sm:block` to drop it on phones without leaving the gap. */
  asideClassName?: string;
  image?: { src: string; position?: string };
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const center = align === "center" && !aside;
  return (
    <section
      data-tone="dark"
      className="relative isolate overflow-clip bg-ink pb-16 pt-[calc(var(--header-h)+2rem)] sm:pb-20 lg:pb-24 lg:pt-[calc(var(--header-h)+2.75rem)]"
    >
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`-z-30 object-cover opacity-45 ${image.position ?? "object-center"}`}
          />
          <span aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 -z-20 h-2/5 bg-gradient-to-t from-ink to-transparent" />
        </>
      )}
      <span aria-hidden className="glow-field pointer-events-none absolute inset-0 -z-10" />
      <span aria-hidden className="grain -z-10" />

      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        {crumbs && <Breadcrumbs items={crumbs} />}

        <div
          className={`${crumbs ? "mt-10 lg:mt-12" : ""} ${
            aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16" : ""
          }`}
        >
          <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
            {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
            <h1 className={`display-2 ${eyebrow ? "mt-6" : ""}`}>{title}</h1>
            {lede && <div className={`lede mt-6 ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{lede}</div>}
            {actions && (
              <div className={`mt-9 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>{actions}</div>
            )}
          </div>
          {aside && <div className={`min-w-0 ${asideClassName}`}>{aside}</div>}
        </div>

        {children}
      </div>

      <span aria-hidden className="hairline-gold absolute inset-x-0 bottom-0 opacity-50" />
    </section>
  );
}
