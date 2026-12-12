import Link from "next/link";
import {
  areas,
  featuredAreaSlugs,
  localities,
  mapsSearchUrl,
  services,
  site,
} from "@/lib/site";
import { Logo } from "@/components/Logo";
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

// The full area list is far too long for a footer (it reads as link spam):
// link the featured ones and send the rest through /areas.
const footerAreas = featuredAreaSlugs
  .map((slug) => areas.find((a) => a.slug === slug))
  .filter((a): a is NonNullable<typeof a> => Boolean(a));

// Null profiles are skipped — never point one at a network's homepage.
const socialLinks = [
  { label: "Google Business Profile", href: site.social.google },
  { label: "Instagram", href: site.social.instagram },
  { label: "Facebook", href: site.social.facebook },
].filter((s): s is { label: string; href: string } => Boolean(s.href));

const linkClass = "text-ivory-body transition-colors hover:text-gold-light";

export function Footer() {
  return (
    <footer data-tone="dark" className="relative isolate overflow-clip bg-ink text-sm">
      <span aria-hidden className="hairline-gold absolute inset-x-0 top-0" />
      <span aria-hidden className="grain -z-10" />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-page gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.35fr_1.1fr_0.8fr_0.75fr] lg:py-20">
        <div>
          <Link href="/" aria-label={`${site.name} — home`} className="inline-block rounded-lg">
            <Logo size="lg" />
          </Link>
          <p className="mt-6 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-gold-light">
            {site.motto.join(" • ")}
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-ivory-muted">
            <span className="text-ivory-body">{site.name}.</span> {site.tagline}
          </p>

          <address className="mt-7 space-y-3 not-italic">
            <p className="flex gap-3 text-ivory-body">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span className="max-w-xs">{site.address.full}</span>
            </p>
            <p className="flex gap-3 text-ivory-body">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{site.hoursLabel}</span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${site.phone.tel}`} className="font-medium text-ivory transition-colors hover:text-gold-light">
                {site.phone.display}
              </a>
            </p>
            {site.email && (
              <p className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </p>
            )}
          </address>

          <a
            href={mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow mt-6"
          >
            Get directions <ArrowIcon className="h-4 w-4" />
          </a>
        </div>

        <nav aria-label="Services">
          <p className="eyebrow">Services</p>
          <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-1">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas we serve">
          <p className="eyebrow">Areas</p>
          <ul className="mt-5 space-y-2.5">
            {footerAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className={linkClass}>
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/areas" className="font-medium text-gold-light transition-colors hover:text-ivory">
                All {localities.length} areas →
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <nav aria-label="Company">
            <p className="eyebrow">Company</p>
            <ul className="mt-5 space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {socialLinks.length > 0 && (
            <>
              <p className="eyebrow mt-9">Find us</p>
              <ul className="mt-5 space-y-2.5">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* The extra bottom padding below md keeps the dark ground running under
            the sticky call bar instead of leaving a pale strip behind it. */}
        <div className="mx-auto flex max-w-page flex-col gap-2 px-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-6 text-xs text-ivory-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pb-6">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {site.address.locality}, {site.address.city}.
          </p>
          <p>
            {site.rating
              ? `Rated ${site.rating.value} ★ across ${site.rating.count} Google reviews.`
              : `Window film, glass & blinds · ${services.length} services · ${localities.length} areas covered.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
