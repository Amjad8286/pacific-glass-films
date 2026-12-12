"use client";

import { useEffect, useId, useRef, useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { CheckIcon, CopyIcon, WhatsAppIcon } from "@/components/Icons";

export type QuoteChoice = { id: string; label: string; enquiry: string };

const NOT_SURE: QuoteChoice = {
  id: "not-sure",
  label: "Not sure yet",
  enquiry: "advice on which film or glass work suits my glass",
};

type Status = "idle" | "opening" | "sent";

/**
 * Three-field quote request with no backend: submitting opens WhatsApp with
 * the message written out. It catches the call-averse visitor who will never
 * dial but will happily tap three fields.
 *
 * Browsers can't report whether the new tab opened, so after sending the form
 * always offers a second way through: open WhatsApp again, or copy the text.
 */
export function QuoteForm({
  choices,
  defaultChoice,
  areas,
  defaultArea = "",
  whatsapp,
  shortName,
}: {
  choices: QuoteChoice[];
  defaultChoice?: string;
  /** Locality names, offered as suggestions for the area field. */
  areas: string[];
  defaultArea?: string;
  /** Number in international format without "+", as wa.me wants it. */
  whatsapp: string;
  shortName: string;
}) {
  const uid = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [area, setArea] = useState(defaultArea);
  const [choice, setChoice] = useState(defaultChoice ?? "");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const options = [...choices, NOT_SURE];
  const picked = options.find((o) => o.id === choice) ?? NOT_SURE;
  const trimmedName = name.trim();
  const nameError = trimmedName.length < 2 ? "Add your name so we know who to reply to." : "";
  const showNameError = touched && Boolean(nameError);

  // Short name: it opens a chat, where the full registered name reads stiffly.
  const message = `Hi ${shortName}! I'm ${trimmedName}${area.trim() ? ` (in ${area.trim()})` : ""}. I'd like ${
    picked.enquiry
  }. Please advise on next steps.`;
  const href = waLink(whatsapp, message);

  useEffect(() => {
    if (status !== "opening") return;
    const t = setTimeout(() => setStatus("sent"), 1400);
    return () => clearTimeout(t);
  }, [status]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "opening") return;
    setTouched(true);
    if (nameError) {
      nameRef.current?.focus();
      return;
    }
    setStatus("opening");
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard refused (insecure context or permissions): the message is on
      // screen in full, so it can still be selected by hand.
    }
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      // Without JavaScript the form still lands in the chat.
      action={`https://wa.me/${whatsapp}`}
      method="get"
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Your name
          </label>
          <input
            ref={nameRef}
            id={`${uid}-name`}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            onBlur={() => trimmedName && setTouched(true)}
            placeholder="e.g. Rohan"
            autoComplete="name"
            required
            aria-invalid={showNameError || undefined}
            aria-describedby={showNameError ? `${uid}-name-error` : undefined}
            className="field"
          />
          {showNameError && (
            <p id={`${uid}-name-error`} className="mt-2 text-xs font-medium text-[var(--danger)]">
              {nameError}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-area`} className="field-label">
            Your area <span className="normal-case tracking-normal opacity-80">(optional)</span>
          </label>
          <input
            id={`${uid}-area`}
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. Viman Nagar"
            autoComplete="address-level3"
            list={`${uid}-areas`}
            className="field"
          />
          <datalist id={`${uid}-areas`}>
            {areas.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
        </div>
      </div>

      <fieldset>
        <legend className="field-label">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o.id} className="choice">
              <input
                type="radio"
                name={`${uid}-need`}
                value={o.id}
                checked={choice === o.id}
                onChange={() => setChoice(o.id)}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* aria-disabled rather than disabled: disabling the focused button
          would drop keyboard focus to the page. */}
      <button type="submit" className="btn-gold w-full" aria-disabled={status === "opening" || undefined}>
        <WhatsAppIcon className="h-4 w-4" />
        {status === "opening" ? "Opening WhatsApp…" : "Send on WhatsApp"}
      </button>

      <div role="status" aria-live="polite">
        {status === "sent" ? (
          <div className="rounded-2xl border border-gold/30 bg-gold/[0.06] p-4">
            <p className="flex items-start gap-2 text-sm font-medium text-tone-heading">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-tone-accent" />
              Your message is ready in WhatsApp — just press send.
            </p>
            <p className="mt-3 rounded-xl border border-tone-line bg-black/20 p-3 text-[0.8125rem] leading-relaxed text-tone-body">
              {message}
            </p>
            <p className="mt-3 text-xs text-tone-muted">Didn&apos;t open?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn-on-dark btn-sm">
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp
              </a>
              <button type="button" onClick={copy} className="btn-on-dark btn-sm">
                {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                {copied ? "Copied" : "Copy message"}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-xs leading-relaxed text-tone-muted">
            Opens WhatsApp with your message written out. Nothing is stored on this site.
          </p>
        )}
      </div>
    </form>
  );
}
