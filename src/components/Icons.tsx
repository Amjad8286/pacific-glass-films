/**
 * Inline SVG icon set — thin line icons in the manner of the logo's icon row.
 *
 * They inherit `currentColor` and are sized by className, so the same icon is
 * gold on the black bands and gold-deep on paper without a variant. Every icon
 * is decorative (aria-hidden): the text next to it carries the meaning.
 */

import type { PillarId } from "@/lib/site";

type IconProps = { className?: string };

const base = "h-5 w-5";

function Svg({
  className,
  children,
  strokeWidth = 1.5,
}: IconProps & { children: React.ReactNode; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? base}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* ── Interface icons ──────────────────────────────────────────────────── */

export function PhoneIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6.5 3h3l1.5 4-2 1.3a12 12 0 0 0 5.7 5.7L16 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3h1Z" />
    </Svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className ?? base}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.81.83-3.03-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.23-8.23a8.18 8.18 0 0 1 5.81 2.41 8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </Svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M4 12h16M10 17h10" />
    </Svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 21s7-5.4 7-10.5A7 7 0 0 0 5 10.5C5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.5" />
    </Svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 1.9" />
    </Svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </Svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? base} aria-hidden="true" focusable="false">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </Svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2" />
      <path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
    </Svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? base} aria-hidden="true" focusable="false">
      <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.43 1.07 6.27L12 17.13l-5.62 2.97 1.07-6.27L2.9 9.4l6.3-.9L12 2.8Z" />
    </svg>
  );
}

/** The ruler-and-pane mark used for "measured on site". */
export function RulerIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
      <path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4" />
    </Svg>
  );
}

export function DocumentIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 3h8.5L19 7.5V21H6Z" />
      <path d="M14 3v5h5M9 12.5h7M9 16h7" />
    </Svg>
  );
}

/* ── Pillar icons — the logo's icon row, plus the property grouping ───── */

const PILLAR_ICONS: Record<PillarId, (p: IconProps) => JSX.Element> = {
  // Sun with rays.
  "sun-control": ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </Svg>
  ),
  // Shield with a tick.
  safety: ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <path d="M12 2.8 4.8 5.6v5.6c0 4.5 3 7.9 7.2 9.9 4.2-2 7.2-5.4 7.2-9.9V5.6L12 2.8Z" />
      <path d="m8.8 12 2.2 2.2 4.3-4.6" />
    </Svg>
  ),
  // An eye with a line struck through it.
  privacy: ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M4 20 20 4" />
    </Svg>
  ),
  // Blind slats in a frame, with the pull cord.
  blinds: ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <path d="M3 3.5h18" />
      <path d="M5 3.5v13h14v-13" />
      <path d="M5 7h14M5 10.25h14M5 13.5h14" />
      <path d="M16 16.5v4" />
      <circle cx="16" cy="20.6" r="0.6" />
    </Svg>
  ),
  // A sofa under a pendant lamp.
  interiors: ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <path d="M12 2.5v3" />
      <path d="M9 8.5a3 3 0 0 1 6 0Z" />
      <path d="M5 15v-1.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V15" />
      <path d="M3.5 15.5a1.5 1.5 0 0 1 3 0V17h11v-1.5a1.5 1.5 0 0 1 3 0V20h-17Z" />
      <path d="M5.5 20v1.5M18.5 20v1.5" />
    </Svg>
  ),
  // A house beside a tower.
  property: ({ className }) => (
    <Svg className={className} strokeWidth={1.35}>
      <path d="M2.5 12.5 8 8l5.5 4.5V21h-11Z" />
      <path d="M6.5 21v-4.5h3V21" />
      <path d="M13.5 21V4.5l8-1.5V21" />
      <path d="M16.5 7.5h2M16.5 11h2M16.5 14.5h2" />
    </Svg>
  ),
};

export function PillarIcon({ id, className }: { id: PillarId; className?: string }) {
  const Icon = PILLAR_ICONS[id];
  return <Icon className={className} />;
}

/* ── Service icons ────────────────────────────────────────────────────── */

const SERVICE_ICONS: Record<string, (p: IconProps) => JSX.Element> = {
  // Sun over a pane — heat and glare stopped at the glass.
  "sun-control-film": ({ className }) => (
    <Svg className={className}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M12 2.2v1.4M17.5 3.8l-1 1M20.5 9h-1.4M5.5 3.8l1 1M3.5 9h1.4" />
      <path d="M3.5 14.5h17M5.5 18.5h13" />
    </Svg>
  ),
  // Half-mirrored pane: reflective one way, clear the other.
  "one-way-privacy-film": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M12 4v16" />
      <path d="M15 8.5l3.5-2.5M15 12.5l3.5-2.5M15 16.5l3.5-2.5" />
    </Svg>
  ),
  // Pane half-dissolved into etch texture.
  "frosted-glass-film": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M3.5 11h17" />
      <path d="M6.5 14.5h2M11 14.5h2M15.5 14.5h2M6.5 17.5h2M11 17.5h2M15.5 17.5h2" />
    </Svg>
  ),
  // Patterned glass.
  "decorative-glass-film": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M12 7.5 14.2 12 12 16.5 9.8 12Z" />
      <path d="M6.5 9.5v5M17.5 9.5v5" />
    </Svg>
  ),
  // Pane carrying a printed graphic: an image block above lines of text.
  "printed-glass-film": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <rect x="7" y="7.5" width="10" height="5" rx="1" />
      <path d="M7 15.5h10M9 18h6" />
    </Svg>
  ),
  // Shield over glass.
  "safety-security-film": ({ className }) => (
    <Svg className={className}>
      <path d="M12 3 5 5.6v5.6c0 4.3 2.9 7.6 7 9.3 4.1-1.7 7-5 7-9.3V5.6L12 3Z" />
      <path d="M9.2 12.2l2 2 3.6-4" />
    </Svg>
  ),
  // Rays stopped by the pane.
  "uv-protection-film": ({ className }) => (
    <Svg className={className}>
      <path d="M4 20V4" />
      <circle cx="18" cy="12" r="2.6" />
      <path d="M18 7.2V5.8M21.8 8.2l-1 1M22.8 12h1.2M14.4 8.2l1 1M18 16.8v1.4" />
      <path d="M7.5 9.5h3M7.5 12h3M7.5 14.5h3" />
    </Svg>
  ),
  // Glazed frontage carrying a graphic band.
  "office-glass-branding": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M3.5 9.5h17M3.5 14h17" />
      <path d="M6.8 11.8h5.4" />
    </Svg>
  ),
  // House.
  "residential-window-film": ({ className }) => (
    <Svg className={className}>
      <path d="M4 10.5 12 4l8 6.5V20H4Z" />
      <rect x="9.3" y="13" width="5.4" height="7" />
    </Svg>
  ),
  // Tower block.
  "commercial-glass-film": ({ className }) => (
    <Svg className={className}>
      <path d="M4 20V7l7-3v16" />
      <path d="M11 20V10l9 3v7" />
      <path d="M6.8 9.5v1.5M6.8 13.5v1.5M14.8 14v1.5M17.5 15v1.5" />
    </Svg>
  ),
  // Framed mirror.
  "glass-and-mirror": ({ className }) => (
    <Svg className={className}>
      <rect x="5" y="3.5" width="14" height="17" rx="7" />
      <path d="M8.5 9.5 11.5 6.5M8.5 14 13.5 9" />
    </Svg>
  ),
  // A thin, flexible sheet peeling at one corner, with a mirror glint.
  "mirror-glass-stickers": ({ className }) => (
    <Svg className={className}>
      <path d="M5.5 4h13v11.5L14 20H5.5Z" />
      <path d="M18.5 15.5H14V20" />
      <path d="M8.5 10 11.5 7M8.5 13.5 13 9" />
    </Svg>
  ),
  // Blind slats hanging inside a window frame, with the pull cord.
  "window-blinds": ({ className }) => (
    <Svg className={className}>
      <path d="M3.5 4.5h17" />
      <path d="M5.5 4.5v11h13v-11" />
      <path d="M5.5 7.5h13M5.5 10.5h13M5.5 13.5h13" />
      <path d="M16 15.5v4" />
    </Svg>
  ),
  // Car profile.
  "car-window-tinting": ({ className }) => (
    <Svg className={className}>
      <path d="M3 15.5v-2l1.8-4A2 2 0 0 1 6.7 8h10.6a2 2 0 0 1 1.9 1.5l1.8 4v2" />
      <path d="M3 15.5h18" />
      <circle cx="7.2" cy="17" r="1.8" />
      <circle cx="16.8" cy="17" r="1.8" />
      <path d="M9.5 8v5.5" />
    </Svg>
  ),
};

/** Keyed by service slug. Falls back to a plain pane for any service without
 *  a dedicated icon — keep the keys in step with `services` in site.ts. */
export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon =
    SERVICE_ICONS[slug] ??
    (({ className: c }: IconProps) => (
      <Svg className={c}>
        <rect x="3.5" y="4" width="17" height="16" rx="2" />
        <path d="M12 4v16M3.5 12h17" />
      </Svg>
    ));
  return <Icon className={className} />;
}
