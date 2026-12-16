/**
 * Width ÷ height of a JPEG or PNG in /public/gallery/media.
 *
 * The file headers are read at build time by next.config.mjs and inlined as
 * IMAGE_RATIOS, because pages can render on Cloudflare Workers, which have no
 * filesystem. It lets the gallery give landscape shots wide tiles and phone
 * shots tall ones without hand-maintained dimensions in projectMedia.ts.
 */
const ratios: Record<string, number> = JSON.parse(process.env.IMAGE_RATIOS || "{}");

export function imageRatio(publicPath: string, fallback = 0.75): number {
  return ratios[publicPath] ?? fallback;
}
