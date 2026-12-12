import type { Metadata } from "next";
import { openGraphBase, site, whatsappUrl } from "@/lib/site";
import { beforeAfterPairs, PROJECT_MEDIA_CATEGORIES, projectMedia } from "@/lib/projectMedia";
import { imageRatio } from "@/lib/imageRatio";
import { Band, Container, Eyebrow } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ProjectMediaGallery, type GalleryItem } from "@/components/ProjectMediaGallery";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  // Brand omitted — the root layout's title template appends it.
  title: "Window Film Project Gallery",
  description:
    "Photos and video from frosted, reeded, decorative, sun control and branded glass film projects in homes, offices and clinics.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    ...openGraphBase,
    url: `${site.url}/gallery`,
    title: `Window Film Projects Gallery — ${site.name}`,
    description:
      "Recent projects: frosted office partitions, reeded glass screens, decorative privacy film for homes, branded clinic doors, and sun control film.",
  },
};

// Only what the client needs, plus each still's shape for the bento.
const items: GalleryItem[] = projectMedia.map((m) => ({
  src: m.src,
  poster: m.poster,
  mediaType: m.mediaType,
  alt: m.alt,
  title: m.title,
  area: m.area,
  category: m.category,
  description: m.description,
  ratio: imageRatio(m.mediaType === "video" ? (m.poster ?? "") : m.src),
}));

const categories = PROJECT_MEDIA_CATEGORIES.filter(
  (c) => c !== "All Projects" && projectMedia.some((m) => m.category === c),
);
const photoCount = projectMedia.filter((m) => m.mediaType === "image").length;
const videoCount = projectMedia.length - photoCount;

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Our work" }]}
        eyebrow="Our work"
        title="Recent glass film projects"
        lede={
          <p>
            Photos and site video from frosted partitions, reeded glass screens,
            decorative privacy film, branded clinic and office doors, and sun
            control film. Filter by film type, or tap any item to view it full
            size.
          </p>
        }
        // On a phone the panel would push every project below the first
        // screen; the filter chips already show how many items each type has.
        asideClassName="hidden sm:block"
        aside={
          <dl className="glass-panel grid grid-cols-3 divide-x divide-white/10 py-6">
            {[
              { k: photoCount, v: "Photos" },
              { k: videoCount, v: "Site videos" },
              { k: categories.length, v: "Types of work" },
            ].map((s) => (
              <div key={s.v} className="flex flex-col-reverse items-center px-3 text-center">
                <dt className="mt-2 font-display text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ivory-muted">
                  {s.v}
                </dt>
                <dd className="font-mono text-4xl font-medium text-gold-light">{s.k}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Band tone="paper" pad="none" className="pb-20 sm:pb-24" labelledBy="gallery-title">
        <Container>
          <h2 id="gallery-title" className="sr-only">
            Project photos and video
          </h2>
          <ProjectMediaGallery
            items={items}
            categories={categories}
            whatsapp={site.phone.whatsapp}
            shortName={site.shortName}
          />
        </Container>
      </Band>

      {beforeAfterPairs.length > 0 && (
        <Band tone="tint" labelledBy="compare-title-0">
          <Container>
            {beforeAfterPairs.map((pair, i) => (
              <div
                key={pair.from}
                className={`grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 ${i > 0 ? "mt-20" : ""}`}
              >
                <div data-reveal>
                  <Eyebrow>Before &amp; after</Eyebrow>
                  <h2 id={`compare-title-${i}`} className="heading-2 mt-5">
                    {pair.title}
                  </h2>
                  <p className="lede mt-5">{pair.caption}</p>
                  <p className="mt-4 text-sm text-ink-muted">
                    Drag the handle, or focus it and use the arrow keys, to compare
                    the same glass before and after.
                  </p>
                  <a
                    href={whatsappUrl(`Hi! I saw "${pair.title}" in your gallery and I'd like a quote for something similar.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-8"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Ask about this finish
                  </a>
                </div>
                <div data-reveal>
                  <BeforeAfter
                    before={pair.before}
                    after={pair.after}
                    width={pair.width}
                    height={pair.height}
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="mx-auto max-w-md shadow-lift"
                  />
                </div>
              </div>
            ))}
          </Container>
        </Band>
      )}

      <CTABand />
    </>
  );
}
