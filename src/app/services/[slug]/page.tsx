import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  openGraphBase,
  pillarOf,
  pillarServices,
  serviceCover,
  serviceMedia,
  services,
  site,
  whatsappUrl,
  type Service,
} from "@/lib/site";
import { beforeAfterPairs, mediaBySrc } from "@/lib/projectMedia";
import { categorySlug } from "@/lib/slug";
import { Band, Container, Eyebrow, SectionHeading, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { SpecReadout } from "@/components/SpecReadout";
import { CTABand } from "@/components/CTABand";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { BeforeAfter } from "@/components/BeforeAfter";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { ArrowIcon, CheckIcon, PhoneIcon, PillarIcon, WhatsAppIcon } from "@/components/Icons";

// Pre-render every service page at build time (SSG).
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  const { city } = site.address;
  return {
    // Brand omitted — the root layout's title template appends it. shortName
    // keeps the longest service names inside the ~60 char SERP limit.
    title: `${s.shortName ?? s.name} in ${city}`,
    description: s.intro.slice(0, 155),
    alternates: { canonical: `/services/${s.slug}` },
    keywords: [s.keyword, `${s.name} ${city}`, `glass film installation ${city}`, `window film ${city}`],
    openGraph: {
      ...openGraphBase,
      url: `${site.url}/services/${s.slug}`,
      title: `${s.name} in ${city} — ${site.name}`,
      description: s.short,
    },
  };
}

/** Same-group services first, topped up from the full list to three. */
function relatedTo(s: Service): Service[] {
  const pillar = pillarOf(s.slug);
  const siblings = pillar ? pillarServices(pillar).filter((x) => x.slug !== s.slug) : [];
  const rest = services.filter((x) => x.slug !== s.slug && !siblings.includes(x));
  return [...siblings, ...rest].slice(0, 3);
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  const pillar = pillarOf(s.slug);
  const cover = serviceCover(s.slug);
  const work = (serviceMedia[s.slug]?.work ?? [])
    .map(mediaBySrc)
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  // The genuine before/after pair belongs on the branding and print pages.
  const pair =
    s.slug === "office-glass-branding" || s.slug === "printed-glass-film" ? beforeAfterPairs[0] : undefined;
  const related = relatedTo(s);
  const askHref = whatsappUrl(`Hi! I'd like a quote for ${s.name}.`);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(s.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: site.url },
          { name: "Services", url: `${site.url}/services` },
          { name: s.name, url: `${site.url}/services/${s.slug}` },
        ])}
      />

      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name }]}
        eyebrow={s.name}
        title={s.headline}
        lede={<p>{s.short}</p>}
        actions={
          <>
            <a href={askHref} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <WhatsAppIcon className="h-4 w-4" />
              Ask on WhatsApp
            </a>
            <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
              <PhoneIcon className="h-4 w-4" />
              {site.phone.display}
            </a>
          </>
        }
        aside={
          <figure className="relative">
            <span aria-hidden className="absolute -inset-px rounded-[1.75rem] bg-gradient-to-b from-gold/50 via-white/10 to-transparent" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink-raised lg:aspect-[4/5]">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority
                sizes="(min-width: 1024px) 432px, 100vw"
                className="object-cover"
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            </div>
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5">
              <SpecReadout specs={s.specs} variant="panel" />
            </div>
          </figure>
        }
      />

      {/* ── Overview ─────────────────────────────────────────────────────── */}
      <Band tone="paper" labelledBy="overview-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <div>
              <div data-reveal>
                <Eyebrow>Overview</Eyebrow>
                <h2 id="overview-title" className="sr-only">
                  About {s.name}
                </h2>
                <p className="mt-6 font-display text-lg font-medium leading-[1.6] tracking-[-0.01em] text-ink sm:text-[1.375rem] sm:leading-[1.55] lg:text-2xl lg:leading-[1.5]">
                  {s.intro}
                </p>
                {s.detail && <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-body">{s.detail}</p>}
              </div>

              <div data-reveal className="mt-16">
                <h2 className="heading-3 text-2xl">Why people choose it</h2>
                <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3.5 border-t border-paper-line pt-4 leading-relaxed text-ink-body">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full gold-metal text-ink">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div data-reveal className="mt-16">
                <h2 className="heading-3 text-2xl">Best for</h2>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {s.bestFor.map((b) => (
                    <li key={b} className="chip bg-white">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {s.process && s.process.length > 0 && (
                <div data-reveal className="mt-16">
                  <h2 className="heading-3 text-2xl">How installation works</h2>
                  <ol className="relative mt-8 space-y-6 before:absolute before:bottom-3 before:left-[1.125rem] before:top-3 before:w-px before:bg-gradient-to-b before:from-gold before:via-paper-line before:to-transparent">
                    {s.process.map((step, i) => (
                      <li key={step} className="relative flex gap-5">
                        <span className="step-num relative bg-paper">{String(i + 1).padStart(2, "0")}</span>
                        <span className="pt-1.5 leading-relaxed text-ink-body">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {/* Sticks beside the long copy on wide screens. */}
            <aside aria-label="At a glance" className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
              <div className="card p-6 sm:p-7">
                <p className="eyebrow">At a glance</p>
                <SpecReadout specs={s.specs} className="mt-5" />

                {(s.lifespan || s.maintenance) && (
                  <dl className="mt-6 space-y-5 border-t border-paper-line pt-6">
                    {s.lifespan && (
                      <div>
                        <dt className="field-label !mb-1.5">Expected lifespan</dt>
                        <dd className="text-sm leading-relaxed text-ink-body">{s.lifespan}</dd>
                      </div>
                    )}
                    {s.maintenance && (
                      <div>
                        <dt className="field-label !mb-1.5">Maintenance</dt>
                        <dd className="text-sm leading-relaxed text-ink-body">{s.maintenance}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <div className="mt-7 grid gap-2.5">
                  <a href={askHref} target="_blank" rel="noopener noreferrer" className="btn-gold">
                    <WhatsAppIcon className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                  <a href={`tel:${site.phone.tel}`} className="btn-ink">
                    <PhoneIcon className="h-4 w-4 text-gold-light" />
                    {site.phone.display}
                  </a>
                </div>
              </div>

              {pillar && (
                <Link
                  href={`/services#${pillar.id}`}
                  className="group mt-4 flex items-center gap-4 rounded-[1.25rem] border border-paper-line bg-white/60 p-4 transition-colors hover:border-gold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-deep">
                    <PillarIcon id={pillar.id} className="h-5 w-5" />
                  </span>
                  <span className="flex-1 text-sm">
                    <span className="block text-ink-muted">Part of</span>
                    <span className="block font-display font-semibold text-ink">{pillar.name}</span>
                  </span>
                  <ArrowIcon className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-0.5" />
                </Link>
              )}
            </aside>
          </div>
        </Container>
      </Band>

      {/* ── Our work ─────────────────────────────────────────────────────── */}
      {(work.length > 0 || pair) && (
        <Band tone="dark" labelledBy="work-title">
          <Container>
            <SectionHeading
              id="work-title"
              eyebrow="Our work"
              title="See it in our work"
              lede={`Real jobs showing ${s.name.toLowerCase()}.`}
              actions={
                <Link href="/gallery" className="btn-on-dark">
                  Full gallery <ArrowIcon className="h-4 w-4" />
                </Link>
              }
            />
            <div className={`mt-12 grid gap-5 ${pair ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : ""}`}>
              {pair && (
                <figure data-reveal>
                  <BeforeAfter
                    before={pair.before}
                    after={pair.after}
                    width={pair.width}
                    height={pair.height}
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="mx-auto max-w-md lg:max-w-none"
                  />
                  <figcaption className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory-muted lg:max-w-none">
                    <span className="font-display font-semibold text-ivory">{pair.title}.</span> Drag to compare.
                  </figcaption>
                </figure>
              )}
              {work.length > 0 && (
                <ul className={`grid auto-rows-[13rem] grid-cols-2 gap-3 sm:gap-4 ${pair ? "" : "lg:grid-cols-4 lg:auto-rows-[20rem]"}`}>
                  {work.map((item, i) => (
                    <li key={item.src} data-reveal style={revealDelay(i * 70)}>
                      <ProjectCard
                        item={item}
                        href={`/gallery?type=${categorySlug(item.category)}`}
                        sizes="(min-width: 1024px) 300px, 50vw"
                        className="h-full w-full"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Container>
        </Band>
      )}

      {/* ── FAQ — also emitted as FAQPage schema above. ──────────────────── */}
      <Band tone="white" labelledBy="faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div data-reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title" className="heading-2 mt-5">
                Common questions
              </h2>
              <p className="lede mt-5">
                Something not covered here? Ask — we answer on WhatsApp and on
                the phone.
              </p>
              <a href={askHref} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
                <WhatsAppIcon className="h-4 w-4" />
                Ask a question
              </a>
            </div>
            <div data-reveal>
              <FaqList faqs={s.faqs} />
            </div>
          </div>
        </Container>
      </Band>

      {/* ── Related ──────────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <Band tone="tint" labelledBy="related-title">
          <Container>
            <SectionHeading
              id="related-title"
              eyebrow={pillar ? pillar.name : "More services"}
              title="Related services"
              actions={
                <Link href="/services" className="btn-ghost">
                  All services <ArrowIcon className="h-4 w-4" />
                </Link>
              }
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <li key={r.slug} data-reveal style={revealDelay(i * 70)}>
                  <ServiceCard s={r} />
                </li>
              ))}
            </ul>
          </Container>
        </Band>
      )}

      <CTABand service={s} />
    </>
  );
}
