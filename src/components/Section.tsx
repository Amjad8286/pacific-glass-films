import type { CSSProperties, ReactNode } from "react";

/**
 * Layout primitives. Every page is a stack of full-bleed Bands alternating
 * dark and light, each holding a Container. A dark band sets data-tone="dark",
 * so everything inside that uses the tone-* colours, .eyebrow, .field or
 * .choice switches palette without a prop.
 */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

type BandTone = "paper" | "white" | "tint" | "dark";

const BAND_BG: Record<BandTone, string> = {
  paper: "bg-paper",
  white: "bg-white",
  tint: "bg-paper-deep",
  dark: "bg-ink",
};

const BAND_PAD = {
  default: "py-20 sm:py-24 lg:py-28",
  tight: "py-14 sm:py-16",
  none: "",
};

export function Band({
  children,
  tone = "paper",
  pad = "default",
  id,
  className = "",
  labelledBy,
  glow = true,
}: {
  children: ReactNode;
  tone?: BandTone;
  pad?: keyof typeof BAND_PAD;
  id?: string;
  className?: string;
  /** id of the band's heading, so the region is announced by name. */
  labelledBy?: string;
  /** Warm/cool light and grain on dark bands. */
  glow?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={dark ? "dark" : "light"}
      // overflow-clip, not overflow-hidden: it trims the decoration without
      // creating a scroll container, so sticky children keep working.
      className={`relative isolate overflow-clip ${BAND_BG[tone]} ${BAND_PAD[pad]} ${className}`}
    >
      {dark && glow && (
        <>
          <span aria-hidden className="glow-field pointer-events-none absolute inset-0 -z-10" />
          <span aria-hidden className="grain -z-10" />
        </>
      )}
      {children}
    </section>
  );
}

/** Tracked capitals with a short gold rule — the logo's strapline treatment. */
export function Eyebrow({
  children,
  center = false,
  className = "",
}: {
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${className}`}>
      <span aria-hidden className="eyebrow-rule" />
      {children}
      {center && <span aria-hidden className="eyebrow-rule" />}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  actions,
  align = "left",
  className = "",
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  /** Sits to the right of the heading on wide screens (left-aligned only). */
  actions?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div
      data-reveal
      className={`flex flex-col gap-6 ${
        center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"
      } ${className}`}
    >
      <div className={center ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
        <h2 id={id} className={`heading-2 ${eyebrow ? "mt-5" : ""}`}>
          {title}
        </h2>
        {lede && <p className="lede mt-5">{lede}</p>}
      </div>
      {actions && !center && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

/** Staggers a [data-reveal] element: style={revealDelay(120)}. */
export function revealDelay(ms: number): CSSProperties {
  return { ["--reveal-delay" as string]: `${ms}ms` } as CSSProperties;
}
