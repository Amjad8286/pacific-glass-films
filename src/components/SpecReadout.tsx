/**
 * Window-film performance as instrument readouts — the trade's own language.
 * Values render exactly as the data states them ("up to 78%"): never round
 * them up or drop the qualifier. An "up to" is set on its own small line above
 * the figure, so every cell's figure sits on the same baseline.
 *
 * The label is the <dt> and comes first in the source; flex-col-reverse sets
 * the figure above it on screen. Colours follow the surrounding tone.
 */
export function SpecReadout({
  specs,
  variant = "outline",
  className = "",
}: {
  specs: { label: string; value: string }[];
  /** "panel" is frosted black glass, for laying over a photograph. */
  variant?: "outline" | "panel";
  className?: string;
}) {
  return (
    <dl
      className={`grid grid-cols-3 divide-x divide-tone-line overflow-hidden ${
        variant === "panel" ? "glass-panel" : "rounded-2xl border border-tone-line"
      } ${className}`}
    >
      {specs.map((s) => {
        const upTo = s.value.match(/^(up to)\s+(.+)$/i);
        return (
          <div key={s.label} className="flex flex-col-reverse justify-end px-2.5 py-4 text-center sm:px-4 sm:py-5">
            <dt className="mt-1.5 font-display text-[0.625rem] font-semibold uppercase leading-snug tracking-[0.14em] text-tone-muted">
              {s.label}
            </dt>
            <dd className="flex flex-col items-center">
              <span className="h-3 font-display text-[0.5625rem] font-semibold uppercase leading-none tracking-[0.16em] text-tone-muted">
                {upTo?.[1]}
              </span>
              <span className="mt-1 font-mono text-base font-medium leading-tight text-tone-accent sm:text-xl">
                {upTo ? upTo[2] : s.value}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
