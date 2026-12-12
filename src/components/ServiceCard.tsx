import Image from "next/image";
import Link from "next/link";
import { serviceCover, type Service } from "@/lib/site";
import { ArrowIcon, ServiceIcon } from "@/components/Icons";

// Tag → the audience the service is usually bought for. Keeps a long grid
// scannable: visitors pattern-match the picture and tag before reading copy.
// Keys are service slugs from site.ts and must stay in step with them.
const SERVICE_AUDIENCE: Record<string, string> = {
  "sun-control-film": "Home · Office",
  "one-way-privacy-film": "Privacy",
  "frosted-glass-film": "Privacy · Decor",
  "decorative-glass-film": "Decor",
  "printed-glass-film": "Signage · Decor",
  "safety-security-film": "Safety",
  "uv-protection-film": "Protection",
  "office-glass-branding": "Commercial",
  "residential-window-film": "Residential",
  "commercial-glass-film": "Commercial",
  "glass-and-mirror": "Glass & Mirror",
  "mirror-glass-stickers": "Mirror · Decor",
  "window-blinds": "Home · Office",
  "car-window-tinting": "Automotive",
};

/** Picture-led service card for light bands. */
export function ServiceCard({
  s,
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
}: {
  s: Service;
  sizes?: string;
}) {
  const cover = serviceCover(s.slug);
  return (
    <Link href={`/services/${s.slug}`} className="group card card-hover flex h-full flex-col">
      <div className="glint relative aspect-[16/10] overflow-hidden bg-ink">
        <Image
          src={cover.src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <span className="tag absolute left-4 top-4 border border-white/15 bg-ink/65 text-gold-light backdrop-blur-md">
          {SERVICE_AUDIENCE[s.slug] ?? "Window film"}
        </span>
        <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-ink/60 text-gold-light backdrop-blur-md transition-colors group-hover:border-gold-light">
          <ServiceIcon slug={s.slug} className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="heading-3">{s.name}</h3>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-muted">{s.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-gold-deep">
          Explore
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
