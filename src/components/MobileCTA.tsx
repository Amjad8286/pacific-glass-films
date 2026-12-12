import { quoteMessage, site, whatsappUrl } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

// Sticky call / WhatsApp bar below md — for a local trade, a call converts far
// better than a form, so it stays one tap away on every page. The footer's
// bottom row carries matching padding so the dark ground runs underneath it.
export function MobileCTA() {
  return (
    <div
      data-tone="dark"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-ink/90 px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden"
    >
      <a
        href={`tel:${site.phone.tel}`}
        className="btn btn-sm border border-white/15 bg-ink-raised text-ivory"
      >
        <PhoneIcon className="h-4 w-4 text-gold-light" />
        Call now
      </a>
      <a
        href={whatsappUrl(quoteMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold btn-sm"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
