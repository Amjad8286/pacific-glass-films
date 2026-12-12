/**
 * Questions as a native <details> accordion: keyboard operable, works without
 * JavaScript, and the answers stay in the HTML for the FAQPage schema to match.
 */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-tone-line border-y border-tone-line">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 rounded-lg py-5 font-display text-[1.0625rem] font-semibold leading-snug text-tone-heading transition-colors hover:text-tone-accent">
            {f.q}
            <span
              aria-hidden
              className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/50 text-tone-accent transition-transform duration-300 group-open:rotate-45 group-open:border-gold"
            >
              <span className="absolute h-px w-3 bg-current" />
              <span className="absolute h-3 w-px bg-current" />
            </span>
          </summary>
          <p className="faq-answer pb-6 pr-10 leading-relaxed text-tone-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
