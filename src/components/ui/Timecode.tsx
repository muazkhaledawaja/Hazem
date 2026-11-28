"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Running HH:MM:SS:FF timecode (25 fps) since mount. Frozen under reduced motion. */
export default function Timecode({ className }: { className?: string }) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = Date.now();
    const id = setInterval(() => setMs(Date.now() - start), 80);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(ms / 1000);
  const tc = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor((ms % 1000) / 40))}`;
  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }} aria-hidden="true">
      {tc}
    </span>
  );
}
