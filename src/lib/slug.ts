/**
 * URL-safe form of a gallery category, used in the gallery's `?type=` filter.
 * Kept out of projectMedia.ts so the client gallery can import it without the
 * media data.
 */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
