import Link from "next/link";
import {
  pillarServices,
  quoteMessage,
  servicePillars,
  site,
  whatsappUrl,
} from "@/lib/site";
import { Logo } from "@/components/Logo";
import { HeaderShell } from "@/components/HeaderShell";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNav } from "@/components/MobileNav";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

/**
 * One bar: logo, primary navigation, and the quote action. The client pieces
 * (scroll state, services menu, mobile sheet) get plain props rather than
 * importing site.ts, which keeps the service copy out of the browser bundle.
 */
export function Header() {
  const quoteHref = whatsappUrl(quoteMessage);
  const groups = servicePillars.map((p) => ({
    id: p.id,
    name: p.name,
    short: p.short,
    problem: p.problem,
    services: pillarServices(p).map((s) => ({ slug: s.slug, name: s.name })),
  }));

  return (
    <HeaderShell>
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-page items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} — home`} className="shrink-0 rounded-lg">
          <Logo priority />
        </Link>

        <DesktopNav items={site.nav} groups={groups} quoteHref={quoteHref} />

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-2 rounded-full px-2 py-2 font-display text-sm font-medium text-ivory/85 transition-colors hover:text-gold-light xl:inline-flex"
          >
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            {site.phone.display}
          </a>
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold btn-sm hidden sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Free quote
          </a>
          <MobileNav
            items={site.nav}
            groups={groups.map(({ id, short }) => ({ id, short }))}
            logo={<Logo />}
            phone={site.phone}
            quoteHref={quoteHref}
            name={site.name}
            address={site.address.full}
            hours={site.hoursLabel}
          />
        </div>
      </div>
    </HeaderShell>
  );
}
