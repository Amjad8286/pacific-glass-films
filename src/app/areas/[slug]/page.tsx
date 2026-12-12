import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { areas, getArea, openGraphBase, services, site, whatsappUrl } from "@/lib/site";
import { Band, Container, Eyebrow, SectionHeading, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { areaServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArea(params.slug);
  if (!a) return {};

  // The root layout's title template already appends the brand, so it must not
  // be repeated here. shortName keeps the handful of long locality names inside
  // the ~60 char SERP truncation limit.
  const title = `Window Film in ${a.shortName ?? a.name}`;

  return {
    title,
    // Short name keeps the description inside ~160 chars.
    description: `${a.blurb} Window film fitted by ${site.shortName}, free site visit in ${a.name}.`,
    alternates: { canonical: `/areas/${a.slug}` },
    openGraph: {
      ...openGraphBase,
      // OG has no template inheritance here, so the brand is stated in full.
      title: `${title} — ${site.name}`,
      description: a.blurb,
      url: `${site.url}/areas/${a.slug}`,
    },
  };
}

export default function AreaPage({ params }: { params: { slug: string } }) {
  const a = getArea(params.slug);
  if (!a) notFound();

  const isBase = a.name === site.address.locality;

  const topServices = a.topServices
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  const nearby = a.nearby
    .map((slug) => getArea(slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: site.url },
          { name: "Areas We Serve", url: `${site.url}/areas` },
          { name: a.name, url: `${site.url}/areas/${a.slug}` },
        ])}
      />
      <JsonLd data={areaServiceSchema(a)} />
      <JsonLd data={faqSchema(a.faqs)} />

      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Areas", href: "/areas" }, { label: a.name }]}
        eyebrow={a.isHub ? "Areas we serve" : a.region}
        title={
          <>
            Window film &amp; glass work in <span className="gold-text">{a.name}</span>
          </>
        }
        lede={
          <>
            <p>{a.intro}</p>
            {a.covers && (
              <p className="mt-4 text-base text-ivory-muted">This page also covers {a.covers.join(" and ")}.</p>
            )}
          </>
        }
        actions={
          <>
            <a
              href={whatsappUrl(`Hi, I'd like a quote for window film in ${a.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp for a quote
            </a>
            <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone.display}
            </a>
          </>
        }
        aside={
          <div className="glass-panel p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">Around {a.name}</p>
              {isBase && <span className="tag gold-metal text-ink">Our base</span>}
            </div>
            <ul className="mt-5 space-y-3">
              {a.landmarks.map((l) => (
                <li key={l} className="flex items-start gap-3 text-ivory-body">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {l}
                </li>
              ))}
            </ul>
            {/* Some localities ship without a PIN code until one is confirmed. */}
            {a.postalCodes.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="field-label">PIN codes</p>
                <p className="flex flex-wrap gap-2">
                  {a.postalCodes.map((pin) => (
                    <span key={pin} className="rounded-md border border-white/15 px-2 py-1 font-mono text-sm text-gold-light">
                      {pin}
                    </span>
                  ))}
                </p>
              </div>
            )}
          </div>
        }
      />

      {/* Local context — the substance that keeps these pages distinct. */}
      <Band tone="paper" labelledBy="local-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <div data-reveal>
              <Eyebrow>Buildings here</Eyebrow>
              <h2 id="local-title" className="heading-2 mt-5">
                What the glass in {a.name} needs
              </h2>
            </div>
            <div data-reveal style={revealDelay(100)}>
              <p className="font-display text-[1.375rem] font-medium leading-[1.55] tracking-[-0.01em] text-ink sm:text-2xl">
                {a.propertyMix}
              </p>
              <p className="mt-6 flex items-start gap-3 leading-relaxed text-ink-body">
                <PinIcon className="mt-1 h-4 w-4 shrink-0 text-gold-deep" />
                <span>
                  Free site visit and written quote. Fitted by our own team from {site.address.locality}.
                </span>
              </p>
            </div>
          </div>

          {topServices.length > 0 && (
            <div className="mt-20">
              <SectionHeading
                eyebrow="Services"
                title={<>Most requested in {a.name}</>}
                lede="Based on the glass and building types we actually see here."
              />
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {topServices.map((s, i) => (
                  <li key={s.slug} data-reveal style={revealDelay(i * 70)}>
                    <ServiceCard s={s} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Band>

      <Band tone="white" labelledBy="faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div data-reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title" className="heading-2 mt-5">
                {a.name} questions
              </h2>
            </div>
            <div data-reveal>
              <FaqList faqs={a.faqs} />
            </div>
          </div>
        </Container>
      </Band>

      {nearby.length > 0 && (
        <Band tone="tint" pad="tight" labelledBy="nearby-title">
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p id="nearby-title" className="eyebrow">
                  Nearby areas
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {nearby.map((x) => (
                    <li key={x.slug}>
                      <Link href={`/areas/${x.slug}`} className="chip bg-white">
                        {x.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/areas" className="btn-ink shrink-0">
                See every area we cover across {site.address.city}
                <ArrowIcon className="h-4 w-4 text-gold-light" />
              </Link>
            </div>
          </Container>
        </Band>
      )}

      <CTABand area={a.isHub ? undefined : a.name} />
    </>
  );
}
