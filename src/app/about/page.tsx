import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localities, mapsSearchUrl, services, site } from "@/lib/site";
import { mediaBySrc } from "@/lib/projectMedia";
import { Band, Container, Eyebrow, SectionHeading, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  // Brand omitted — the root layout's title template appends it.
  title: `About Us — Window Film in ${site.address.locality}`,
  description: `${site.name} supplies and installs window film, mirror and glass stickers and window blinds across ${site.address.city}, from a base in ${site.address.locality}.`,
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Measured, not estimated",
    body: "Every quote follows a site visit. We measure each pane, note which way it faces and tell you what the film will and will not do about it.",
  },
  {
    title: "The right grade, not the dearest",
    body: "A west-facing living room and a street-facing cabin need different films. We specify for the problem in front of us rather than selling one product into every job.",
  },
  {
    title: "Finished properly",
    body: "Prepped surfaces, wet application, full squeegee-off. An optically flat, bubble-free lay is the whole difference between film that lasts a decade and film that lifts in a year.",
  },
  {
    title: "Nothing left behind",
    body: "Floors protected, offcuts bagged, glass cleaned down before we leave. Most residential jobs are done inside a day with the room usable that evening.",
  },
];

// Two real installs: a printed wall graphic and lattice film on a partition.
const collage = [
  mediaBySrc("/gallery/media/wall-graphic-install-01.jpeg"),
  mediaBySrc("/gallery/media/lattice-partition-install-01.jpeg"),
].filter((m): m is NonNullable<typeof m> => Boolean(m));

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About us"
        title={<>A {site.address.city} glass-film shop built on clean, honest work</>}
        lede={
          <p>
            {site.name} supplies and installs window film across {site.address.city}.
            We work out of {site.address.locality} and cover homes, offices,
            clinics, showrooms and shopfronts — from a single bedroom window to a
            full commercial fit-out.
          </p>
        }
        aside={
          collage.length === 2 ? (
            <div className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[26rem] lg:max-w-none">
              <div className="absolute left-0 top-0 h-[78%] w-[66%] overflow-hidden rounded-[1.5rem] border border-white/10 shadow-panel">
                <Image src={collage[0].src} alt={collage[0].alt} fill priority sizes="(min-width: 1024px) 290px, 60vw" className="object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 h-[62%] w-[56%] overflow-hidden rounded-[1.5rem] border border-gold/40 shadow-panel">
                <Image src={collage[1].src} alt={collage[1].alt} fill sizes="(min-width: 1024px) 250px, 50vw" className="object-cover" />
              </div>
              <span className="glass-panel absolute bottom-6 left-0 px-4 py-3 font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-light">
                From our own jobs
              </span>
            </div>
          ) : undefined
        }
      />

      {/* ── Story ────────────────────────────────────────────────────────── */}
      <Band tone="paper" labelledBy="story-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-20">
            <div data-reveal>
              <Eyebrow>What we do</Eyebrow>
              <h2 id="story-title" className="heading-2 mt-5">
                One team, from measuring to the last squeegee pass
              </h2>
              <div className="mt-8 space-y-6 text-[1.0625rem] leading-relaxed text-ink-body">
                <p>
                  The range runs to {services.length} services: sun control for
                  heat and glare, one-way and frosted film for privacy, safety
                  and security film for glass that people walk into, UV film that
                  stops interiors fading, decorative, printed and branded film for
                  offices and shops — plus mirror and glass stickers, window
                  blinds, and toughened glass and mirror work when the job needs
                  the glass changed rather than treated.
                </p>
                <p>
                  Our approach is simple: measure properly, recommend the film
                  that actually suits your glass and your problem, and finish the
                  job cleanly. The site visit and the written quote cost nothing,
                  and there is no obligation at the end of them.
                </p>
              </div>
              <Link href="/gallery" className="link-arrow mt-8">
                See recent projects <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>

            <aside
              data-reveal
              style={revealDelay(120)}
              aria-label="Visit or call"
              className="card h-fit p-7 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]"
            >
              <p className="eyebrow">Visit or call</p>
              <address className="mt-5 space-y-3.5 text-[0.9375rem] not-italic">
                <p className="flex gap-3 text-ink">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <span className="leading-relaxed">{site.address.full}</span>
                </p>
                <p className="flex gap-3 text-ink">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <span>{site.hoursLabel}</span>
                </p>
                <p className="flex gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <a href={`tel:${site.phone.tel}`} className="font-display font-semibold text-ink hover:text-gold-deep">
                    {site.phone.display}
                  </a>
                </p>
              </address>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-paper-line pt-6">
                <div className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-ink-muted">Window film, glass &amp; blinds services</dt>
                  <dd className="font-mono text-3xl font-medium text-gold-deep">{services.length}</dd>
                </div>
                <div className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-ink-muted">Areas across {site.address.city}</dt>
                  <dd className="font-mono text-3xl font-medium text-gold-deep">{localities.length}</dd>
                </div>
                {site.rating && (
                  <div className="col-span-2 flex flex-col-reverse">
                    <dt className="mt-1 text-xs text-ink-muted">{site.rating.count} Google reviews</dt>
                    <dd className="font-mono text-3xl font-medium text-gold-deep">{site.rating.value} ★</dd>
                  </div>
                )}
              </dl>

              <a href={mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="btn-ink mt-7 w-full">
                Get directions <ArrowIcon className="h-4 w-4 text-gold-light" />
              </a>
            </aside>
          </div>
        </Container>
      </Band>

      {/* ── Quote band ───────────────────────────────────────────────────── */}
      <section data-tone="dark" className="relative isolate overflow-clip bg-ink">
        <Image
          src="/gallery/frosted/frosted-1.jpg"
          alt="Daylight diffusing through textured frosted window film"
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-55"
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
        <span aria-hidden className="grain -z-10" />
        <Container className="py-24 sm:py-32">
          <blockquote data-reveal className="max-w-2xl">
            <span aria-hidden className="block font-display text-7xl leading-none gold-text">
              &ldquo;
            </span>
            <p className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ivory sm:text-[2.6rem]">
              Film is only as good as the <span className="gold-text">hands that lay it.</span>
            </p>
          </blockquote>
        </Container>
      </section>

      {/* ── Principles ───────────────────────────────────────────────────── */}
      <Band tone="white" labelledBy="principles-title">
        <Container>
          <SectionHeading
            id="principles-title"
            eyebrow="How we work"
            title="Four things we don't compromise on"
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-paper-line bg-paper-line sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} data-reveal style={revealDelay(i * 80)} className="bg-white p-8 sm:p-10">
                <span className="font-mono text-sm font-medium text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="heading-3 mt-4 text-[1.375rem]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Band>

      <CTABand />
    </>
  );
}
