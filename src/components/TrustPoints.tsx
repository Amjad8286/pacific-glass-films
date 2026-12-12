import { trustPoints } from "@/lib/site";
import { CheckIcon } from "@/components/Icons";

/** What every enquiry is promised — no counts, years or ratings, only process. */
export function TrustPoints({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {trustPoints.map((p) => (
        <li key={p} className="flex items-center gap-2 text-sm font-medium text-tone-body">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold/50 text-tone-accent">
            <CheckIcon className="h-3 w-3" />
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}
