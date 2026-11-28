"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BTN } from "./btn";

/** Row in a list column; highlighted when its edit page is open. */
export function ListLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`row flex w-full gap-3 items-center p-4 border-b border-line text-text ${active ? "bg-raised" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Right-hand edit panel. Remounts per route, so the fade replays when the selection changes. */
export function Panel({ eyebrow, aside, children }: { eyebrow: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section
      key={usePathname()}
      className="fade-sm flex-[3_1_460px] min-w-0 bg-surface border border-line p-6 flex flex-col gap-5"
    >
      <div className="flex justify-between items-center gap-4">
        <div className="mono text-[11px] text-accent">{eyebrow}</div>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** Save / Cancel row for forms; Delete (its own form) is rendered next to it by the page. */
export function FormActions({ cancelHref, children }: { cancelHref: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5 justify-end">
      <Link href={cancelHref} className={BTN.ghost}>
        Cancel
      </Link>
      {children}
    </div>
  );
}

export function Chip({ tone, children }: { tone: "accent" | "warning" | "muted" | "danger"; children: React.ReactNode }) {
  const cls = {
    accent: "bg-[#163A4A] text-accent",
    warning: "bg-[#3A2E14] text-warning",
    danger: "bg-[#3A1E22] text-danger",
    muted: "bg-line text-subtle",
  }[tone];
  return <span className={`font-mono text-[10px] tracking-[0.08em] px-2 py-1 whitespace-nowrap ${cls}`}>{children}</span>;
}

/**
 * Image frame that flags a failed load in red. Sets `data-broken` so an ancestor can
 * react with `has-[[data-broken]]:` utilities.
 */
export function CheckedImage({ src, alt, empty = "NO IMAGE" }: { src: string | null; alt: string; empty?: string }) {
  const [broken, setBroken] = useState(false);
  // The SSR'd <img> can fail before hydration attaches onError — check when the ref attaches.
  const checkLoaded = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) setBroken(true);
  };
  const msg = (t: string, danger = false) => (
    <span className={`font-mono text-[10px] text-center p-3 ${danger ? "text-danger" : "text-subtle"}`} data-broken={danger || undefined}>
      {t}
    </span>
  );
  return (
    <div className="aspect-[4/3] bg-raised flex items-center justify-center overflow-hidden">
      {!src
        ? msg(empty)
        : broken
          ? msg("⚠ IMAGE FAILED TO LOAD — RE-UPLOAD", true)
          : (
            // eslint-disable-next-line @next/next/no-img-element
            <img ref={checkLoaded} src={src} alt={alt} className="w-full h-full object-cover" onError={() => setBroken(true)} />
          )}
    </div>
  );
}
