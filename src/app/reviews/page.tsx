import type { Metadata } from "next";
import { mapsSearchUrl, reviews, site, workProcess } from "@/lib/site";
import { Band, Container, SectionHeading, revealDelay } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { ReviewCard } from "@/components/ReviewCard";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, PhoneIcon, StarIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: site.rating
    ? `Reviews — ${site.rating.value} ★ on Google`
    : "Customer Reviews & Feedback",
  description: `Customer reviews of ${site.name}, ${site.address.locality} — window film, glass stickers and blinds fitted across ${site.address.city}.`,
  alternates: { canonical: "/reviews" },
};

/**
 * Review markup is emitted only when `site.rating` is set, i.e. when there is a
 * Business Profile rating behind it. Publishing an aggregateRating a profile
 * cannot back up is a structured-data violation — see the note in site.ts.
 */
const reviewSchema = site.rating
  ? {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${site.url}/#business`,
      name: site.name,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: site.rating.value,
        reviewCount: site.rating.count,
      },
      review: reviews.map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.name },
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        reviewBody: r.text,
      })),
    }
  : null;

export default function ReviewsPage() {
  const googleUrl = site.social.google ?? mapsSearchUrl;

  return (
    <>
      {reviewSchema && <JsonLd data={reviewSchema} />}

      <PageHeader
        align="center"
        crumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
        eyebrow="Reviews"
        title={
          site.rating
            ? `Rated ${site.rating.value} ★ across ${site.rating.count} Google reviews`
            : reviews.length > 0
              ? "What customers say about the work"
              : "Customer reviews"
        }
        lede={
          <p>
            {reviews.length > 0
              ? "We let the work speak. Here is a sample of the feedback left after window film, frosted glass and privacy film jobs across the city."
              : "Reviews from our customers will appear here as they come in. Until then, you can find us on Google Maps, or call us with any question about your glass."}
          </p>
        }
        actions={
          <>
            <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
              {site.social.google ? "Read all reviews on Google" : "Find us on Google Maps"}
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone.display}
            </a>
          </>
        }
      />

      {reviews.length > 0 ? (
        <Band tone="paper" labelledBy="reviews-list-title">
          <Container>
            <h2 id="reviews-list-title" className="sr-only">
              Customer reviews
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r, i) => (
                <li key={r.name} data-reveal style={revealDelay(i * 70)}>
                  <ReviewCard {...r} />
                </li>
              ))}
            </ul>
          </Container>
        </Band>
      ) : (
        // Nothing to quote until there are real reviews of this business — so
        // show how a job runs instead of an empty grid or borrowed praise.
        <Band tone="paper" labelledBy="process-title">
          <Container>
            <SectionHeading
              id="process-title"
              eyebrow="While the reviews come in"
              title="How every job runs"
              lede="What you can hold us to on any job, from the first visit to the handover."
              align="center"
            />
            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {workProcess.map((step, i) => (
                <li key={step.title} data-reveal style={revealDelay(i * 80)} className="card p-7">
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="heading-3 mt-6">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-body">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Band>
      )}

      {/* Asking for a review only makes sense once the profile link exists. */}
      {site.social.google && (
        <Band tone="white" pad="tight" labelledBy="leave-review-title">
          <Container className="flex flex-col items-center gap-5 text-center">
            <span className="flex gap-1 text-gold" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="h-5 w-5" />
              ))}
            </span>
            <h2 id="leave-review-title" className="heading-3 text-2xl">
              Had work done by us? Leave a review.
            </h2>
            <a href={site.social.google} target="_blank" rel="noopener noreferrer" className="btn-ink">
              Review us on Google <ArrowIcon className="h-4 w-4 text-gold-light" />
            </a>
          </Container>
        </Band>
      )}

      <CTABand />
    </>
  );
}
