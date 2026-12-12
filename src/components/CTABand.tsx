import Image from "next/image";
import {
  localities,
  quoteSteps,
  servicePillars,
  site,
  type Service,
} from "@/lib/site";
import { QuoteForm, type QuoteChoice } from "@/components/QuoteForm";
import { Eyebrow } from "@/components/Section";
import { PhoneIcon } from "@/components/Icons";

/**
 * The chips the quote form offers: the service being viewed (if any), then the
 * logo's five pillars, less the one that service belongs to. On the Sun
 * Control Film page a "Sun control" chip beside it reads as the same choice
 * twice.
 */
export function quoteChoices(service?: Service): QuoteChoice[] {
  const pillars = servicePillars
    .filter((p) => !p.secondary && !(service && p.services.includes(service.slug)))
    .map((p) => ({ id: p.id, label: p.short, enquiry: p.enquiry }));
  return service
    ? [
        {
          id: service.slug,
          label: service.shortName ?? service.name,
          enquiry: `a quote for ${(service.shortName ?? service.name).toLowerCase()}`,
        },
        ...pillars,
      ]
    : pillars;
}

/** Props for QuoteForm that every page passes the same way. */
export function quoteFormProps(service?: Service, area?: string) {
  return {
    choices: quoteChoices(service),
    defaultChoice: service?.slug,
    areas: localities.map((a) => a.name),
    defaultArea: area,
    whatsapp: site.phone.whatsapp,
    shortName: site.shortName,
  };
}

/** The closing quote band on every page but Contact (which leads with the form). */
export function CTABand({
  service,
  area,
  id = "quote",
}: {
  /** Preselects this service in the form. */
  service?: Service;
  /** Prefills the area field, on area pages. */
  area?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone="dark"
      className="relative isolate overflow-clip bg-ink py-20 sm:py-24 lg:py-28"
    >
      <Image
        src="/gallery/sun-control/sun-4.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-30 object-cover opacity-30"
      />
      <span aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      <span aria-hidden className="glow-field pointer-events-none absolute inset-0 -z-10" />
      <span aria-hidden className="grain -z-10" />
      <span aria-hidden className="hairline-gold absolute inset-x-0 top-0 opacity-60" />

      <div className="mx-auto grid w-full max-w-page items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16">
        <div data-reveal>
          <Eyebrow>Free site visit</Eyebrow>
          <h2 id={`${id}-title`} className="heading-2 mt-5">
            Get a <span className="gold-text">measured</span> quote
          </h2>
          <p className="lede mt-5 max-w-xl">
            We measure your glass, recommend the right film grade for its
            orientation, and put the price in writing — no obligation.
          </p>

          <ol className="mt-9 space-y-5">
            {quoteSteps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1.5 leading-relaxed text-ivory-body">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-1 text-ivory-body">
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            Prefer to talk?
            <a
              href={`tel:${site.phone.tel}`}
              className="whitespace-nowrap font-display font-semibold text-gold-light underline-offset-4 hover:underline"
            >
              Call {site.phone.display}
            </a>
          </p>
        </div>

        <div data-reveal className="glass-panel p-6 sm:p-8">
          <p className="font-display text-lg font-semibold text-ivory">Request a quote on WhatsApp</p>
          <p className="mb-6 mt-1 text-sm text-ivory-muted">Takes under a minute.</p>
          <QuoteForm {...quoteFormProps(service, area)} />
        </div>
      </div>
    </section>
  );
}
