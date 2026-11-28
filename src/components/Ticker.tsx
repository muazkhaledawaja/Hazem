import type { SkillGroup } from "@/lib/supabase/types";

export default function Ticker({ groups }: { groups: SkillGroup[] }) {
  const items = [...new Set(groups.flatMap((g) => g.items))];
  if (!items.length) return null;
  // Repeat to fill wide screens, then double for a seamless -50% loop.
  const run = Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat();
  return (
    <div className="border-y border-line overflow-hidden py-[22px]">
      <ul className="sr-only" aria-label="Skills and tools">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="track flex w-max gap-12 display text-[40px] whitespace-nowrap" aria-hidden="true">
        {[...run, ...run].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            <span>{t}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
