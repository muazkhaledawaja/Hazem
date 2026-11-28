"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clipTag, layoutTimeline } from "@/lib/period";
import type { ExperienceRow } from "@/lib/supabase/types";

/** Clickable V1-style strip of roles; the open role's clip turns white. */
export default function TimelineStrip({ items, height = 40, labels = true }: { items: ExperienceRow[]; height?: number; labels?: boolean }) {
  const path = usePathname();
  const { clips, ticks } = layoutTimeline(items);
  if (!clips.length) return <p className="m-0 text-[13px] text-subtle">No roles yet.</p>;
  return (
    <div>
      <div className="relative bg-raised" style={{ height }}>
        <div className="ph absolute -top-1 -bottom-1 w-0.5 bg-accent z-[2] pointer-events-none" style={{ boxShadow: "0 0 10px #5FB8DC" }} aria-hidden="true" />
        {clips.map(({ item, left, width }) => {
          const href = `/admin/experience/${item.id}`;
          const active = path === href;
          return (
            <Link
              key={item.id}
              href={href}
              title={`${item.company} · ${item.period}`}
              aria-label={`${item.company}, ${item.period}`}
              className={`absolute top-1 bottom-1 overflow-hidden whitespace-nowrap px-1 font-mono text-[10px] font-medium text-on-accent transition-colors flex items-center ${active ? "bg-text" : "bg-accent hover:bg-[#8fd0ea]"}`}
              style={{ left: `${left}%`, width: `${width}%` }}
            >
              {labels ? clipTag(item.company) : ""}
            </Link>
          );
        })}
      </div>
      {ticks.length > 0 && (
        <div className="flex justify-between font-mono text-[10px] text-subtle mt-1.5">
          <span>{ticks[0]}</span>
          <span>{ticks[ticks.length - 1]}</span>
        </div>
      )}
    </div>
  );
}
