/**
 * wa.me link builder, kept free of site data so client components can import it
 * without pulling site.ts (and every service and area) into the browser bundle.
 * Server code should call `whatsappUrl()` from site.ts, which supplies the
 * business number; client components receive the number as a prop.
 */
export function waLink(number: string, message?: string) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
