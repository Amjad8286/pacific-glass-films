"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRightIcon, PlayIcon } from "@/components/Icons";

export type ProjectCardItem = {
  src: string;
  poster?: string;
  mediaType: "image" | "video";
  alt: string;
  title: string;
  area: string;
  category: string;
};

/**
 * A project photo or clip — a link (`href`) or, in the gallery, a button that
 * opens the viewer (`onOpen`). Videos show their poster and play a muted
 * preview while a mouse rests on the card. The <video> is only created on
 * first hover, so a page of cards downloads no footage up front, and touch
 * screens never autoplay.
 */
export function ProjectCard({
  item,
  href,
  onOpen,
  sizes,
  className = "",
  priority = false,
  showText = true,
}: {
  item: ProjectCardItem;
  href?: string;
  onOpen?: (trigger: HTMLElement) => void;
  sizes: string;
  className?: string;
  priority?: boolean;
  showText?: boolean;
}) {
  const isVideo = item.mediaType === "video";
  const still = isVideo ? item.poster : item.src;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [preview, setPreview] = useState(false);

  const start = (e: React.PointerEvent) => {
    if (!isVideo || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPreview(true);
    videoRef.current?.play().catch(() => {});
  };
  const stop = () => videoRef.current?.pause();

  const body = (
    <>
      {still && (
        <Image
          src={still}
          alt={item.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}
      {isVideo && preview && (
        <video
          ref={videoRef}
          src={item.src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-t ${
          showText ? "from-ink/90 via-ink/20 to-transparent" : "from-ink/50 via-transparent to-transparent"
        }`}
      />
      <span aria-hidden className="glint absolute inset-0" />

      {isVideo && (
        <span className="tag absolute left-3.5 top-3.5 border border-white/15 bg-ink/65 text-ivory backdrop-blur-md">
          <PlayIcon className="h-3 w-3 text-gold-light" />
          Video
        </span>
      )}
      <span
        aria-hidden
        className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-ivory opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <ArrowUpRightIcon className="h-4 w-4" />
      </span>

      {showText && (
        <span className="absolute inset-x-0 bottom-0 p-4 text-left sm:p-5">
          {/* Narrow tiles on phones carry the title alone. */}
          <span className="mb-1.5 hidden font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-light sm:block">
            {item.category}
          </span>
          <span className="block font-display text-sm font-semibold leading-snug text-ivory sm:text-base">
            {item.title}
          </span>
          <span className="mt-0.5 hidden text-xs text-ivory-muted sm:block">{item.area}</span>
        </span>
      )}
    </>
  );

  const shared = `group relative isolate block overflow-hidden rounded-[1.25rem] bg-ink-raised ${className}`;

  if (onOpen) {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${item.title}${isVideo ? " (video)" : ""}`}
        onClick={(e) => onOpen(e.currentTarget)}
        onPointerEnter={start}
        onPointerLeave={stop}
        className={shared}
      >
        {body}
      </button>
    );
  }

  return (
    <Link href={href ?? "/gallery"} onPointerEnter={start} onPointerLeave={stop} className={shared}>
      {body}
    </Link>
  );
}
