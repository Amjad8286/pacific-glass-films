import Link from "next/link";
import { servicePillars, site } from "@/lib/site";
import { PhoneIcon, PillarIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section
      data-tone="dark"
      className="relative isolate flex min-h-[85svh] items-center overflow-clip bg-ink pb-20 pt-[calc(var(--header-h)+3rem)]"
    >
      <span aria-hidden className="glow-field pointer-events-none absolute inset-0 -z-10" />
      <span aria-hidden className="grain -z-10" />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-mono text-[32vw] font-medium leading-none text-white/[0.03] lg:text-[22rem]"
      >
        404
      </span>

      <div className="mx-auto w-full max-w-2xl px-5 text-center sm:px-8">
        <p className="eyebrow">
          <span aria-hidden className="eyebrow-rule" />
          Error 404
          <span aria-hidden className="eyebrow-rule" />
        </p>
        <h1 className="display-2 mt-6">
          This page is <span className="gold-text">clear glass</span>
        </h1>
        <p className="lede mx-auto mt-5 max-w-md">There&apos;s nothing here — let&apos;s get you back.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-gold">
            Back to home
          </Link>
          <Link href="/services" className="btn-on-dark">
            Browse window films
          </Link>
        </div>

        <ul className="mx-auto mt-12 flex max-w-xl flex-wrap justify-center gap-2">
          {servicePillars
            .filter((p) => !p.secondary)
            .map((p) => (
              <li key={p.id}>
                <Link href={`/services#${p.id}`} className="chip">
                  <PillarIcon id={p.id} className="h-4 w-4 text-gold-light" />
                  {p.short}
                </Link>
              </li>
            ))}
        </ul>

        <p className="mt-10 flex items-center justify-center gap-2 text-sm text-ivory-muted">
          <PhoneIcon className="h-4 w-4 text-gold-light" />
          Or call{" "}
          <a href={`tel:${site.phone.tel}`} className="font-semibold text-ivory hover:text-gold-light">
            {site.phone.display}
          </a>
        </p>
      </div>
    </section>
  );
}
