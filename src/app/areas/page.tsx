import type { Metadata } from "next";
import Link from "next/link";
import {
  AREA_REGIONS,
  areas,
  areasByRegion,
  localities,
  openGraphBase,
  site,
} from "@/lib/site";
import { Band, Container } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { AreaDirectory } from "@/components/AreaDirectory";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ArrowIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  // Brand omitted — the root layout's title template appends it.
  title: `Areas We Serve Across ${site.address.city}`,
  description: `Window film, glass stickers and blinds across ${site.address.city}: Kondhwa, NIBM, Hadapsar, Kharadi, Viman Nagar, Koregaon Park, Baner, Aundh, Wakad and more. Free site visit.`,
  alternates: { canonical: "/areas" },
  openGraph: {
    ...openGraphBase,
    title: `Areas We Serve — ${site.name}, ${site.address.city}`,
    description: `Every ${site.address.city} locality we cover, from Kharadi and Viman Nagar in the east to Baner, Aundh and Wakad in the west.`,
    url: `${site.url}/areas`,
  },
};

export default function AreasPage() {
  const hubs = areas.filter((a) => a.isHub);
  // Localities, not pages — the city hub is not a locality of its own.
  const total = localities.length;
  const regions = AREA_REGIONS.map((region) => ({
    name: region,
    areas: areasByRegion(region).map((a) => ({
      slug: a.slug,
      name: a.name,
      blurb: a.blurb,
      covers: a.covers ?? [],
      terms: a.postalCodes,
      isBase: a.name === site.address.locality,
    })),
  })).filter((r) => r.areas.length > 0);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: site.url },
          { name: "Areas We Serve", url: `${site.url}/areas` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Areas served by ${site.name}`,
          numberOfItems: areas.length,
          itemListElement: areas.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: a.name,
            url: `${site.url}/areas/${a.slug}`,
          })),
        }}
      />

      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Areas" }]}
        eyebrow="Where we work"
        title={<>Window film across {site.address.city}</>}
        lede={
          <p>
            We work out of {site.address.locality} and cover {total} localities
            across the city — from the bungalows of Koregaon Park to the
            high-rise societies of Wakad and Nanded City. Site visits and
            written quotes are free everywhere on this list.
          </p>
        }
        actions={
          <>
            {hubs.map((h) => (
              <Link key={h.slug} href={`/areas/${h.slug}`} className="btn-gold">
                {h.name} city overview <ArrowIcon className="h-4 w-4" />
              </Link>
            ))}
            <a href={`tel:${site.phone.tel}`} className="btn-on-dark">
              <PhoneIcon className="h-4 w-4" />
              Is my area covered?
            </a>
          </>
        }
        aside={
          <div className="glass-panel p-6 sm:p-7">
            <p className="eyebrow">Coverage</p>
            <ul className="mt-5 divide-y divide-white/10">
              {regions.map((r) => (
                <li key={r.name} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-display font-semibold text-ivory">{r.name}</span>
                  <span className="font-mono text-sm text-gold-light">
                    {String(r.areas.length).padStart(2, "0")} areas
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-start gap-3 rounded-xl border border-gold/30 bg-gold/[0.06] p-4 text-sm text-ivory-body">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <span>
                <span className="font-semibold text-ivory">Our base: {site.address.locality}</span>
                <br />
                {site.address.neighbourhood}, {site.address.city} {site.address.postalCode}
              </span>
            </p>
          </div>
        }
      />

      <Band tone="paper" labelledBy="directory-title">
        <Container>
          <h2 id="directory-title" className="sr-only">
            Every area we cover
          </h2>
          <AreaDirectory regions={regions} phone={site.phone} />
        </Container>
      </Band>

      <CTABand />
    </>
  );
}
