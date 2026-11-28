"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Todo = { title: string; sub: string; cta: string; href: string; tone: "warning" | "danger" | "accent" };
type Img = { title: string; url: string; href: string };

const DOT = { warning: "bg-warning", danger: "bg-danger", accent: "bg-accent" };

/** Server-computed todos plus a client-side probe that flags images which fail to load. */
export default function AttentionList({ todos, images }: { todos: Todo[]; images: Img[] }) {
  const [broken, setBroken] = useState<Todo[]>([]);
  useEffect(() => {
    let alive = true;
    images.forEach((img) => {
      const probe = new window.Image();
      probe.onerror = () =>
        alive &&
        setBroken((b) => [
          ...b,
          { title: `${img.title} image failed to load`, sub: "Re-upload a JPG or PNG under 5 MB", cta: "FIX", href: img.href, tone: "danger" },
        ]);
      probe.src = img.url;
    });
    return () => {
      alive = false;
    };
  }, [images]);

  const all = [...broken, ...todos];
  return (
    <section className="flex-[3_1_480px] min-w-0 bg-surface border border-line">
      <div className="flex justify-between items-center px-5 py-[18px] border-b border-line">
        <h2 className="m-0 text-[15px] font-semibold">Needs attention</h2>
        <span className="font-mono text-[11px] text-subtle">{all.length} ITEMS</span>
      </div>
      {all.length === 0 && <p className="m-0 px-5 py-6 text-[14px] text-muted">All clear — nothing needs fixing.</p>}
      {all.map((t, i) => (
        <Link key={i} href={t.href} className="row flex gap-3.5 items-center px-5 py-4 border-b border-line last:border-b-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${DOT[t.tone]}`} aria-hidden="true" />
          <span className="flex-1 min-w-0">
            <span className="block text-[14px] font-medium">{t.title}</span>
            <span className="block text-[13px] text-subtle mt-0.5">{t.sub}</span>
          </span>
          <span className="font-mono text-[11px] text-accent whitespace-nowrap">{t.cta} →</span>
        </Link>
      ))}
    </section>
  );
}
