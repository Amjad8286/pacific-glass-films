import type { Metadata } from "next";
import {
  mapsEmbedUrl,
  mapsSearchUrl,
  quoteSteps,
  site,
  whatsappUrl,
} from "@/lib/site";
import { Band, Container, Eyebrow, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { quoteFormProps } from "@/components/CTABand";
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: `Call, WhatsApp or visit ${site.name} in ${site.address.locality}, ${site.address.city}. Free site visits for window film and blinds across ${site.address.city}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const actions = [
    {
      icon: <PhoneIcon className="h-6 w-6" />,
      label: "Call",
      value: site.phone.display,
      note: site.hoursLabel,
      href: `tel:${site.phone.tel}`,
      cta: "Call now",
      external: false,
    },
    {
      icon: <WhatsAppIcon className="h-6 w-6" />,
      label: "WhatsApp",
      value: site.phone.display,
      note: "Message any time — photos of the glass are welcome.",
      href: whatsappUrl("Hi! I'd like a free site visit for window film."),
      cta: "Message us",
      external: true,
    },
    {
      icon: <PinIcon className="h-6 w-6" />,
      label: "Visit",
      value: `${site.address.locality}, ${site.address.city}`,
      note: site.address.full,
      href: mapsSearchUrl,
      cta: "Get directions",
      external: true,
    },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Get in touch"
        title="Book a free site visit"
        lede={
          <p>
            Tell us your glass area and what you need — heat, privacy, safety or
            a fresh look — and we&apos;ll measure and quote, free of charge.
          </p>
        }
        actions={
          <ol className="grid w-full gap-4">
            {quoteSteps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1.5 leading-relaxed text-ivory-body">{step}</span>
              </li>
            ))}
          </ol>
        }
        aside={
          <div id="quote" className="glass-panel p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-ivory">Request a quote on WhatsApp</h2>
            <p className="mb-6 mt-1 text-sm text-ivory-muted">Takes under a minute.</p>
            <QuoteForm {...quoteFormProps()} />
          </div>
        }
      />

      <Band tone="paper" labelledBy="reach-title">
        <Container>
          <Eyebrow>Other ways to reach us</Eyebrow>
          <h2 id="reach-title" className="heading-2 mt-5">
            Call, message or drop in
          </h2>

          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {actions.map((a, i) => (
              <li key={a.label} data-reveal style={revealDelay(i * 80)}>
                <a
                  href={a.href}
                  {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group card card-hover flex h-full flex-col p-7"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-deep transition-colors group-hover:border-gold group-hover:bg-gold/10">
                    {a.icon}
                  </span>
                  <span className="mt-6 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                    {a.label}
                  </span>
                  <span className="mt-1.5 font-display text-2xl font-bold tracking-[-0.01em] text-ink">{a.value}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{a.note}</span>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-gold-deep">
                    {a.cta}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div data-reveal className="card flex flex-col gap-6 p-7">
              <div>
                <p className="eyebrow">Hours</p>
                <p className="mt-3 flex gap-3 text-ink">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  {site.hoursLabel}
                </p>
              </div>
              <div>
                <p className="eyebrow">Address</p>
                <address className="mt-3 flex gap-3 not-italic leading-relaxed text-ink">
                  <PinIcon className="mt-1 h-4 w-4 shrink-0 text-gold-deep" />
                  {site.address.full}
                </address>
              </div>
              {site.email && (
                <div>
                  <p className="eyebrow">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-3 flex gap-3 text-ink hover:text-gold-deep">
                    <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    {site.email}
                  </a>
                </div>
              )}
              <a href={mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="btn-ink mt-auto">
                Get directions <ArrowIcon className="h-4 w-4 text-gold-light" />
              </a>
            </div>

            <div data-reveal className="card relative min-h-[22rem] overflow-hidden p-0 lg:min-h-[26rem]">
              {/* Shows until the embed paints, or if it is blocked. */}
              <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-paper-deep text-ink-muted">
                <PinIcon className="h-8 w-8 text-gold-deep" />
                <span className="font-display text-sm font-semibold">
                  {site.address.neighbourhood}, {site.address.locality}
                </span>
              </div>
              <iframe
                title={`Map to ${site.name}, ${site.address.locality}`}
                className="relative h-full min-h-[22rem] w-full lg:min-h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapsEmbedUrl}
              />
            </div>
          </div>
        </Container>
      </Band>
    </>
  );
}
