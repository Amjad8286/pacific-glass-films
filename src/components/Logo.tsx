import Image from "next/image";
import { site } from "@/lib/site";
import pgMark from "@/assets/brand/pg-mark.webp";

/**
 * The brand mark: the gold "P" and chrome "G" monogram with its glass skyline,
 * cut from the supplied logo (src/assets/brand/logo-source.png) by
 * scripts/build-brand-assets.py. The cut-out has a transparent ground made for
 * black, so it is only ever placed on dark surfaces.
 *
 * The same script derives every other copy of the mark — src/app/icon.png,
 * src/app/apple-icon.png, public/favicon.ico and the artwork of the share card
 * (src/app/opengraph-image.tsx) — so they cannot drift. Re-run it when the
 * logo changes.
 */
export function LogoMark({
  className = "h-10 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={pgMark}
      alt=""
      aria-hidden
      priority={priority}
      sizes="(min-width: 1024px) 96px, 72px"
      className={className}
    />
  );
}

/**
 * Mark plus wordmark, set like the logo: PACIFIC in gold, GLASS FILMS in
 * tracked chrome between two gold rules. Live text, so it stays crisp at any
 * size; the source text is in sentence case (CSS sets the capitals), so screen
 * readers say the name rather than spell it.
 */
export function Logo({
  size = "md",
  priority = false,
  className = "",
}: {
  size?: "md" | "lg";
  priority?: boolean;
  className?: string;
}) {
  const lg = size === "lg";
  return (
    <span className={`flex items-center ${lg ? "gap-4" : "gap-2.5 lg:gap-3"} ${className}`}>
      <LogoMark
        priority={priority}
        className={lg ? "h-14 w-auto" : "h-9 w-auto lg:h-11"}
      />
      <span className="flex flex-col items-center leading-none">
        <span
          className={`gold-text font-display font-extrabold uppercase ${
            lg ? "-mr-[0.16em] text-[1.7rem] tracking-[0.16em]" : "-mr-[0.15em] text-[1.06rem] tracking-[0.15em] lg:text-[1.22rem]"
          }`}
        >
          {site.brand.lead}
        </span>
        <span className={`flex items-center ${lg ? "mt-1.5 gap-2" : "mt-1 gap-1.5"}`}>
          <span aria-hidden className={`h-px bg-gold/80 ${lg ? "w-5" : "w-2.5 lg:w-3"}`} />
          <span
            className={`chrome-text font-display font-semibold uppercase ${
              lg ? "-mr-[0.3em] text-[0.72rem] tracking-[0.3em]" : "-mr-[0.28em] text-[0.5rem] tracking-[0.28em] lg:text-[0.56rem]"
            }`}
          >
            {site.brand.trail}
          </span>
          <span aria-hidden className={`h-px bg-gold/80 ${lg ? "w-5" : "w-2.5 lg:w-3"}`} />
        </span>
      </span>
    </span>
  );
}
