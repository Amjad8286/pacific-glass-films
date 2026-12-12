import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  AREA_REGIONS,
  areas,
  featuredAreaSlugs,
  jobIncludes,
  localities,
  mapsSearchUrl,
  pillarServices,
  quoteMessage,
  reviews,
  servicePillars,
  services,
  site,
  whatsappUrl,
  workProcess,
} from "@/lib/site";
import { beforeAfterPairs, mediaBySrc } from "@/lib/projectMedia";
import { categorySlug } from "@/lib/slug";
import { Band, Container, Eyebrow, SectionHeading, revealDelay } from "@/components/Section";
import { ReviewCard } from "@/components/ReviewCard";
import { CTABand } from "@/components/CTABand";
import { ProjectCard } from "@/components/ProjectCard";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CountUp } from "@/components/CountUp";
import { TrustPoints } from "@/components/TrustPoints";
import {
  ArrowIcon,
  CheckIcon,
  PhoneIcon,
  PillarIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const { city, locality } = site.address;

/** The hero still: a real job, frosted film on a stair balustrade. */
const HERO_SRC = "/gallery/media/frosted-stair-balustrade-01.jpeg";
const hero = mediaBySrc(HERO_SRC);

/** One shot per kind of job, so the strip shows range. The first leads. */
const FEATURED_SRCS = [
  "/gallery/media/reeded-dente-partition-01.jpeg",
  "/gallery/media/branded-dente-doors-01.jpeg",
  "/gallery/media/reeded-sliding-doors-01.mp4",
  "/gallery/media/solar-bedroom-window-night-01.jpeg",
  "/gallery/media/office-entrance-door-01.jpeg",
];
const featuredWork = FEATURED_SRCS.map(mediaBySrc).filter(
  (m): m is NonNullable<typeof m> => Boolean(m),
);

const pillars = servicePillars.filter((p) => !p.secondary);
const propertyGroup = servicePillars.find((p) => p.secondary);

/** Bento placement for the five needs, in logo order. */
const PILLAR_TILE: Record<string, string> = {
  "sun-control": "lg:col-span-7 lg:row-span-2",
  safety: "lg:col-span-5",
  privacy: "lg:col-span-5",
  blinds: "lg:col-span-5",
  interiors: "lg:col-span-7",
};

/** "up to 78%" → { prefix: "up to", num: 78, suffix: "%" }. Exact data wording. */
function parseSpec(value: string) {
  const m = value.match(/^(up to\s+)?(\d+)(%?)$/i);
  return m ? { prefix: (m[1] ?? "").trim(), num: Number(m[2]), suffix: m[3] } : null;
}
const sunControl = services.find((s) => s.slug === "sun-control-film");
const performance = (sunControl?.specs ?? [])
  .map((s) => ({ ...s, parsed: parseSpec(s.value) }))
  .filter((s) => s.parsed);

const homeAreas = featuredAreaSlugs
  .map((slug) => areas.find((a) => a.slug === slug))
  .filter((a): a is NonNullable<typeof a> => Boolean(a));

const pair = beforeAfterPairs[0];

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        data-tone="dark"
        aria-labelledby="hero-title"
        className="relative isolate overflow-clip bg-ink pt-[calc(var(--header-h)+2.5rem)] lg:pt-[calc(var(--header-h)+3.5rem)]"
      >
        <span aria-hidden className="glow-field pointer-events-none absolute inset-0 -z-10" />
        <span aria-hidden className="grain -z-10" />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-32 top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-gold/[0.12] blur-[120px]"
        />

        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div>
              {/* Carries the full business name — the header wordmark holds
                  only the short one. */}
              <Eyebrow>
                {site.name} · {locality}, {city}
              </Eyebrow>
              <h1 id="hero-title" className="display-1 mt-7">
                Window film,
                <br />
                engineered for
                <br />
                <span className="gold-text">{city} glass.</span>
              </h1>
              <p className="lede mt-7 max-w-xl">
                Sun control, privacy, safety and decorative film — measured
                against your own glazing, matched to the way it faces, and fitted
                bubble-free by our own team from {locality}.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp a free quote
                </a>
                <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
                  <PhoneIcon className="h-4 w-4" />
                  Call {site.phone.display}
                </a>
              </div>

              <TrustPoints className="mt-9" />
            </div>

            {/* A real job, drifting slowly like light moving across a pane. */}
            {hero && (
              <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
                <span aria-hidden className="absolute -inset-px rounded-[1.75rem] bg-gradient-to-b from-gold/60 via-white/10 to-transparent" />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink-raised sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src={hero.src}
                    alt={hero.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 520px, (min-width: 448px) 448px, 100vw"
                    className="animate-drift object-cover"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                </div>
                <figcaption className="glass-panel absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 px-5 py-4 sm:inset-x-6 sm:bottom-6">
                  <span>
                    <span className="block font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-light">
                      Our work · {hero.category}
                    </span>
                    <span className="mt-1 block font-display text-sm font-semibold text-ivory">{hero.title}</span>
                  </span>
                  <Link
                    href={`/gallery?type=${categorySlug(hero.category)}`}
                    aria-label={`More ${hero.category.toLowerCase()} in our work`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-light transition-colors hover:bg-gold/15"
                  >
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                </figcaption>
              </figure>
            )}
          </div>
        </Container>

        {/* The logo's icon row: the five things the business does. */}
        <nav aria-label="Services by need" className="mt-16 border-t border-white/10 lg:mt-20">
          <Container>
            <ul className="grid grid-cols-5">
              {pillars.map((p, i) => (
                <li key={p.id} className={i > 0 ? "border-l border-white/10" : ""}>
                  <Link
                    href={`/services#${p.id}`}
                    className="group flex h-full flex-col items-center gap-3 px-1 py-6 text-center sm:py-8"
                  >
                    <PillarIcon
                      id={p.id}
                      className="h-7 w-7 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-9 sm:w-9"
                    />
                    <span className="font-display text-[0.625rem] font-semibold uppercase leading-tight tracking-[0.14em] text-ivory-body transition-colors group-hover:text-gold-light sm:text-[0.6875rem] sm:tracking-[0.2em]">
                      <span className="sm:hidden">{p.short}</span>
                      <span className="hidden sm:inline">{p.name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      </section>

      {/* ── Problem chooser ──────────────────────────────────────────────── */}
      <Band tone="paper" labelledBy="needs-title">
        <Container>
          <SectionHeading
            id="needs-title"
            eyebrow={site.motto.join(" · ")}
            title="What do you want from your glass?"
            lede="Start with the problem. Every service sits under one of five needs — pick yours and see the films and fittings that solve it."
            actions={
              <Link href="/services" className="btn-ghost">
                All {services.length} services <ArrowIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid auto-rows-[minmax(19rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[16.5rem] lg:gap-5">
            {pillars.map((p, i) => {
              const list = pillarServices(p);
              const big = p.id === "sun-control";
              return (
                <div
                  key={p.id}
                  data-reveal
                  style={revealDelay(i * 70)}
                  className={`${PILLAR_TILE[p.id]} ${big ? "sm:col-span-2" : ""}`}
                >
                  <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-ink p-6 sm:p-7" data-tone="dark">
                    <Image
                      src={p.image.src}
                      alt=""
                      fill
                      sizes={big ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"}
                      className="-z-20 object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/50 to-ink/5" />
                    <span aria-hidden className="glint absolute inset-0" />

                    <span className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-ink/50 text-gold-light backdrop-blur-md">
                        <PillarIcon id={p.id} className="h-5 w-5" />
                      </span>
                      <span className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        {p.name}
                      </span>
                    </span>

                    <div className="mt-auto pt-10">
                    <h3 className={`font-display font-bold leading-tight tracking-[-0.015em] text-ivory ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                      {/* Stretched link: the whole tile opens the group. */}
                      <Link href={`/services#${p.id}`} className="after:absolute after:inset-0 after:rounded-[1.5rem]">
                        {p.problem}
                      </Link>
                    </h3>
                    {big && <p className="mt-3 max-w-md leading-relaxed text-ivory-body">{p.description}</p>}

                    <ul className="relative z-10 mt-4 flex flex-wrap gap-2">
                      {list.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="inline-flex items-center rounded-full border border-white/20 bg-ink/40 px-3 py-1.5 text-xs font-medium text-ivory backdrop-blur-md transition-colors hover:border-gold-light hover:text-gold-light"
                          >
                            {s.shortName ?? s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {propertyGroup && (
            <div
              data-reveal
              className="mt-5 flex flex-col gap-5 rounded-[1.5rem] border border-paper-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-deep">
                  <PillarIcon id={propertyGroup.id} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">{propertyGroup.problem}?</p>
                  <p className="text-sm text-ink-muted">{propertyGroup.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {pillarServices(propertyGroup).map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="btn-ghost btn-sm">
                    {s.shortName ?? s.name} <ArrowIcon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Band>

      {/* ── Performance ──────────────────────────────────────────────────── */}
      {sunControl && performance.length > 0 && (
        <Band tone="dark" labelledBy="performance-title">
          <Container>
            <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
              <div data-reveal>
                <Eyebrow>Sun control film · typical performance</Eyebrow>
                <h2 id="performance-title" className="heading-2 mt-5">
                  Same daylight, same view — <span className="gold-text">minus the heat.</span>
                </h2>
                <p className="lede mt-5">
                  Without the heat, fading and glare that west-facing glass lets
                  through in a {city} summer.
                </p>
                <Link href={`/services/${sunControl.slug}`} className="link-arrow mt-8">
                  How sun control film works <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              <div data-reveal style={revealDelay(120)}>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {performance.map((s) => (
                    <div key={s.label} className="card-dark flex flex-col-reverse justify-end p-6">
                      <dt className="mt-5 border-t border-white/10 pt-4 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ivory-muted">
                        {s.label}
                      </dt>
                      <dd>
                        <span className="block h-4 font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-light/80">
                          {s.parsed!.prefix}
                        </span>
                        <CountUp
                          value={s.parsed!.num}
                          suffix={s.parsed!.suffix}
                          className="mt-1 block font-mono text-5xl font-medium tracking-tight text-gold-light lg:text-[3.4rem]"
                        />
                        <span aria-hidden className="mt-5 block h-1 overflow-hidden rounded-full bg-white/10">
                          <span
                            className="meter-fill block h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light"
                            style={{ ["--pct" as string]: s.parsed!.num / 100 } as CSSProperties}
                          />
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-ivory-muted">
                  Typical figures for sun control film. What your glass gets
                  depends on the grade chosen for it — and that grade is named in
                  your written quote.
                </p>
              </div>
            </div>
          </Container>
        </Band>
      )}

      {/* ── Before / after + how we work ─────────────────────────────────── */}
      <Band tone="paper" labelledBy="process-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            {pair && (
              <figure data-reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
                <BeforeAfter
                  before={pair.before}
                  after={pair.after}
                  width={pair.width}
                  height={pair.height}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="mx-auto max-w-md shadow-lift lg:max-w-none"
                />
                <figcaption className="mx-auto mt-5 max-w-md lg:max-w-none">
                  <span className="block font-display font-semibold text-ink">{pair.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
                    {pair.caption} Drag to compare.
                  </span>
                </figcaption>
              </figure>
            )}

            <div>
              <div data-reveal>
                <Eyebrow>How we work</Eyebrow>
                <h2 id="process-title" className="heading-2 mt-5">
                  A fit you never have to think about again
                </h2>
                <p className="lede mt-5">
                  Most film that fails was never wrong on paper — it was the
                  wrong grade for that glass, or it was laid onto a surface that
                  was not properly prepped. We work the other way round.
                </p>
              </div>

              <ol className="relative mt-12 space-y-10 before:absolute before:bottom-4 before:left-[1.125rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-gold before:via-paper-line before:to-transparent">
                {workProcess.map((step, i) => (
                  <li key={step.title} data-reveal style={revealDelay(i * 90)} className="relative flex gap-6">
                    <span className="step-num relative bg-paper">{String(i + 1).padStart(2, "0")}</span>
                    <div className="pt-1">
                      <h3 className="heading-3">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-body">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Band>

      {/* ── Featured work ────────────────────────────────────────────────── */}
      {featuredWork.length > 0 && (
        <Band tone="dark" labelledBy="work-title">
          <Container>
            <SectionHeading
              id="work-title"
              eyebrow="Our work"
              title="Recent glass film projects"
              lede="Photographs and clips from real jobs — reeded and frosted partitions, branded clinic doors, sun control film in a high-rise flat."
              actions={
                <Link href="/gallery" className="btn-on-dark">
                  Full gallery <ArrowIcon className="h-4 w-4" />
                </Link>
              }
            />
            <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:auto-rows-[15.5rem] lg:grid-cols-4 lg:gap-5">
              {featuredWork.map((item, i) => (
                <div
                  key={item.src}
                  data-reveal
                  style={revealDelay(i * 70)}
                  className={i === 0 ? "col-span-2 row-span-2" : ""}
                >
                  <ProjectCard
                    item={item}
                    href={`/gallery?type=${categorySlug(item.category)}`}
                    sizes={i === 0 ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
                    className="h-full w-full"
                  />
                </div>
              ))}
            </div>
          </Container>
        </Band>
      )}

      {/* ── Reviews ──────────────────────────────────────────────────────── */}
      <Band tone="white" labelledBy="reviews-title">
        <Container>
          {reviews.length > 0 ? (
            <>
              <SectionHeading
                id="reviews-title"
                eyebrow="Customer feedback"
                title="What customers say about the work"
                lede={site.rating ? `Rated ${site.rating.value} ★ across ${site.rating.count} Google reviews.` : undefined}
                align="center"
              />
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r) => (
                  <ReviewCard key={r.name} {...r} />
                ))}
              </div>
            </>
          ) : (
            // No testimonials yet: point to the Business Profile rather than
            // leave an empty grid or borrow quotes that are not ours.
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div data-reveal>
                <Eyebrow>Customer feedback</Eyebrow>
                <h2 id="reviews-title" className="heading-2 mt-5">
                  Customer reviews
                </h2>
                <p className="lede mt-5">
                  Reviews from our customers will appear here as they come in.
                  Until then, you can find us on Google Maps.
                </p>
                <a
                  href={site.social.google ?? mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink mt-8"
                >
                  {site.social.google ? "Read our reviews on Google" : "Find us on Google Maps"}
                  <ArrowIcon className="h-4 w-4 text-gold-light" />
                </a>
              </div>
              <div data-reveal style={revealDelay(120)} className="card p-7 sm:p-9">
                <p className="eyebrow">What every job includes</p>
                <ul className="mt-6 space-y-4">
                  {jobIncludes.map((line) => (
                    <li key={line} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full gold-metal text-ink">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-relaxed text-ink-body">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Container>
      </Band>

      {/* ── Areas ────────────────────────────────────────────────────────── */}
      <Band tone="tint" labelledBy="areas-title">
        <Container>
          <SectionHeading
            id="areas-title"
            eyebrow="Where we work"
            title={`Window film across ${city}`}
            lede={`Based in ${locality}, covering ${localities.length} localities from Kharadi and Viman Nagar in the east to Baner, Aundh and Wakad in the west.`}
            actions={
              <Link href="/areas" className="btn-ink">
                All {localities.length} areas <ArrowIcon className="h-4 w-4 text-gold-light" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {AREA_REGIONS.map((region, i) => {
              const list = homeAreas.filter((a) => a.region === region);
              if (list.length === 0) return null;
              return (
                <div key={region} data-reveal style={revealDelay(i * 90)} className="card p-6 sm:p-7">
                  <p className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    {region}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {list.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/areas/${a.slug}`} className="chip bg-paper">
                          {a.name}
                          {a.slug === "kondhwa" && <span className="tag gold-metal text-ink">Our base</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </Band>

      <CTABand />
    </>
  );
}
