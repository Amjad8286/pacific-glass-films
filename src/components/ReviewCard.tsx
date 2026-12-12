import type { Review } from "@/lib/site";

/**
 * A customer quote. No stars: a review entry carries no rating of its own, and
 * every star on the site must come from the verified `site.rating`.
 */
export function ReviewCard({ name, area, tag, text }: Review) {
  return (
    <figure className="card flex h-full flex-col p-7">
      <span aria-hidden className="font-display text-5xl leading-none text-gold">
        &ldquo;
      </span>
      <blockquote className="mt-2 flex-1 text-[0.9875rem] leading-relaxed text-ink-body">{text}</blockquote>
      <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-paper-line pt-5 text-sm">
        <span>
          <span className="font-display font-semibold text-ink">{name}</span>
          <span className="text-ink-muted"> · {area}</span>
        </span>
        {tag && <span className="tag border border-gold/40 text-gold-deep">{tag}</span>}
      </figcaption>
    </figure>
  );
}
