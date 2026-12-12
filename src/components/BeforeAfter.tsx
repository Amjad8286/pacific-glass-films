"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Drag-to-compare slider for two frames of the SAME glass from the same
 * viewpoint (see `beforeAfterPairs` in projectMedia.ts — only genuine pairs).
 *
 * A pointer drags anywhere on the frame; the keyboard and assistive tech use
 * the range input layered over it, which also carries the focus ring.
 */
export function BeforeAfter({
  before,
  after,
  width,
  height,
  sizes,
  className = "",
}: {
  before: { image: string; alt: string };
  after: { image: string; alt: string };
  width: number;
  height: number;
  sizes: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={frameRef}
      className={`group relative isolate cursor-ew-resize select-none overflow-hidden rounded-[1.25rem] bg-ink-raised [touch-action:pan-y] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={before.image} alt={before.alt} fill sizes={sizes} draggable={false} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image src={after.image} alt={after.alt} fill sizes={sizes} draggable={false} className="object-cover" />
      </div>

      <span className="tag absolute left-4 top-4 bg-ink/70 text-ivory backdrop-blur-md">Before</span>
      <span className="tag gold-metal absolute right-4 top-4 text-ink">After</span>

      {/* Divider and handle */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-gold-light via-gold to-gold-light shadow-[0_0_18px_rgba(243,214,116,0.55)]"
        style={{ left: `${pos}%` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full gold-metal text-ink shadow-gold ring-4 ring-ink/40 transition-transform group-active:scale-95 group-has-[input:focus-visible]:ring-gold-light"
        style={{ left: `${pos}%` }}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </span>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after: move left to see more of the after frame, right for more of the before"
        aria-valuetext={`${Math.round(pos)}% before`}
        // Pointers are handled by the frame; the input serves keys and AT.
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
    </div>
  );
}
