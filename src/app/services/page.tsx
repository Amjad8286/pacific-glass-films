import type { Metadata } from "next";
import Image from "next/image";
import {
  openGraphBase,
  pillarServices,
  quoteMessage,
  servicePillars,
  services,
  site,
  whatsappUrl,
  type ServicePillar,
} from "@/lib/site";
import { Band, Container, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABand } from "@/components/CTABand";
import { PhoneIcon, PillarIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  // Brand omitted — the root layout's title template appends it.
  title: `Window Film Services in ${site.address.city}`,
  description: `Window film and glass film — sun control, privacy, frosted, decorative and printed — plus mirror and glass stickers and window blinds, fitted from ${site.address.locality}.`,
  alternates: { canonical: "/services" },
  openGraph: {
    ...openGraphBase,
    url: `${site.url}/services`,
    title: `Glass Film Services in ${site.address.city} — ${site.name}`,
    description: `Window film and glass film installation across ${site.address.city} homes, offices and commercial buildings, plus mirror and glass stickers and window blinds.`,
  },
};

// A service missing from every group still gets listed, under "Other".
const grouped = new Set(servicePillars.flatMap((p) => p.services));
const ungrouped = services.filter((s) => !grouped.has(s.slug));

const MOSAIC = [
  { src: "/gallery/media/reeded-dente-partition-01.jpeg", className: "row-span-2" },
  { src: "/gallery/sun-control/sun-4.jpg", className: "" },
  { src: "/gallery/media/branded-dente-doors-01.jpeg", className: "row-span-2" },
  { src: "/gallery/privacy/privacy-1.jpg", className: "" },
];

/**
 * Closes a group's last row when its cards don't fill it, so a one-service
 * group doesn't sit beside a gap: the group's picture, its problem and a
 * WhatsApp enquiry worded for it.
 */
function PillarAsk({ pillar, className }: { pillar: ServicePillar; className: string }) {
  return (
    <li data-reveal className={className}>
      <div data-tone="dark" className="relative isolate flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-[1.25rem] bg-ink p-7">
        <Image src={pillar.image.src} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="-z-20 object-cover opacity-70" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <p className="eyebrow">{pillar.name}</p>
        <p className="mt-4 max-w-md font-display text-2xl font-bold leading-tight text-ivory">{pillar.problem}?</p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory-body">
          Tell us about the glass — we&apos;ll recommend the right option at the free site visit.
        </p>
        <a
          href={whatsappUrl(`Hi! I'd like ${pillar.enquiry}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold btn-sm mt-6 self-start"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Ask on WhatsApp
        </a>
      </div>
    </li>
  );
}

function PillarSection({ pillar, index }: { pillar: ServicePillar; index: number }) {
  const list = pillarServices(pillar);
  if (list.length === 0) return null;
  // Empty slots left in the last row at three columns (lg) and two (sm).
  const lgGap = (3 - (list.length % 3)) % 3;
  const smGap = list.length % 2;
  return (
    <Band tone={index % 2 === 0 ? "paper" : "white"} id={pillar.id} labelledBy={`${pillar.id}-title`} pad="none" className="py-16 sm:py-20">
      <Container>
        <div data-reveal className="grid gap-6 border-b border-paper-line pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div className="flex items-start gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-deep">
              <PillarIcon id={pillar.id} className="h-7 w-7" />
            </span>
            <div>
              <p className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                <span className="font-mono text-gold-deep">{String(index + 1).padStart(2, "0")}</span> · {pillar.problem}
              </p>
              <h2 id={`${pillar.id}-title`} className="mt-1.5 font-display text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[2rem]">
                {pillar.name}
              </h2>
            </div>
          </div>
          <p className="leading-relaxed text-ink-body lg:text-right">{pillar.description}</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <li key={s.slug} data-reveal style={revealDelay(i * 70)}>
              <ServiceCard s={s} />
            </li>
          ))}
          {lgGap > 0 && (
            <PillarAsk
              pillar={pillar}
              className={`${smGap ? "sm:col-span-1" : "sm:col-span-2"} ${lgGap === 2 ? "lg:col-span-2" : "lg:col-span-1"}`}
            />
          )}
        </ul>
      </Container>
    </Band>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title={<>Window film, glass film and blinds, fitted across {site.address.city}</>}
        lede={
          <p>
            From cutting afternoon heat and blocking UV to creating private
            office cabins and securing shopfront glass — here is the complete
            range we supply and install for homes, offices, and commercial
            buildings across {site.address.city}.
          </p>
        }
        actions={
          <>
            <a href={whatsappUrl(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp a free quote
            </a>
            <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone.display}
            </a>
          </>
        }
        aside={
          <div aria-hidden className="hidden h-[26rem] grid-cols-2 grid-rows-3 gap-3 lg:grid">
            {MOSAIC.map((m) => (
              <div
                key={m.src}
                className={`relative overflow-hidden rounded-2xl border border-white/10 bg-ink-raised ${m.className}`}
              >
                <Image src={m.src} alt="" fill sizes="220px" className="object-cover opacity-90" />
              </div>
            ))}
          </div>
        }
      />

      <div>
        {/* Jump bar: sticks under the header while the groups scroll past. */}
        <nav
          aria-label="Service groups"
          className="sticky top-[var(--header-h)] z-30 border-b border-paper-line bg-paper/90 backdrop-blur-xl"
        >
          <Container>
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-3">
              {servicePillars.map((p) => (
                <li key={p.id} className="shrink-0">
                  <a href={`#${p.id}`} className="chip bg-white">
                    <PillarIcon id={p.id} className="h-4 w-4 text-gold-deep" />
                    {p.short}
                    <span className="font-mono text-[0.6875rem] text-ink-muted">{p.services.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>

        {servicePillars.map((p, i) => (
          <PillarSection key={p.id} pillar={p} index={i} />
        ))}

        {ungrouped.length > 0 && (
          <Band tone="tint" id="other" labelledBy="other-title" pad="tight">
            <Container>
              <h2 id="other-title" className="heading-2">
                Other services
              </h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {ungrouped.map((s) => (
                  <li key={s.slug}>
                    <ServiceCard s={s} />
                  </li>
                ))}
              </ul>
            </Container>
          </Band>
        )}
      </div>

      <section aria-label="Not sure which service" className="bg-paper-deep">
        <Container className="flex flex-col items-start gap-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-display text-xl font-semibold leading-snug text-ink">
            Not sure which film your glass needs? Describe the room — we&apos;ll
            recommend the grade at the free site visit.
          </p>
          <a href="#quote" className="btn-ink shrink-0">
            Ask for advice
          </a>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
