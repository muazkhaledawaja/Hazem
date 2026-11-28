import SectionLabel from "@/components/ui/SectionLabel";
import { clipTag, layoutTimeline } from "@/lib/period";
import type { ExperienceRow } from "@/lib/supabase/types";

const WAVE = Array.from({ length: 64 }, (_, i) => ({ h: 30 + ((i * 37) % 60), d: ((i * 0.07) % 1.2).toFixed(2) }));

export default function Experience({ items }: { items: ExperienceRow[] }) {
  if (!items.length) return null;
  const { clips, ticks } = layoutTimeline(items);
  return (
    <section id="timeline" className="pt-10 pb-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto">
      <SectionLabel>02 / THE EDIT — EXPERIENCE</SectionLabel>
      <h2 className="display m-0 mb-12" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>
        Career timeline
      </h2>

      <div className="bg-surface border border-line p-5 font-mono text-[11px]" aria-hidden="true">
        {ticks.length > 0 && (
          <div className="flex justify-between text-subtle pl-11 mb-2.5">
            {ticks.map((t, i) => (
              <span key={i} className={i % 2 ? "hidden sm:inline" : ""}>{t}</span>
            ))}
          </div>
        )}
        <div className="relative ml-11">
          <div className="ph absolute -top-2 -bottom-2 w-0.5 bg-accent z-[3]" style={{ boxShadow: "0 0 12px #5FB8DC" }} />
          <div className="relative h-11 bg-raised mb-1.5">
            <span className="absolute -left-11 top-3.5 text-subtle">V1</span>
            {clips.map(({ item, left, width }) => (
              <div
                key={item.id}
                title={`${item.company} · ${item.period}`}
                className="absolute top-1 bottom-1 bg-accent text-on-accent px-1.5 overflow-hidden whitespace-nowrap leading-9 font-medium"
                style={{ left: `${left}%`, width: `${width}%` }}
              >
                {clipTag(item.company)}
              </div>
            ))}
          </div>
          <div className="relative h-11 bg-raised flex items-center gap-[3px] px-1 overflow-hidden">
            <span className="absolute left-0 -translate-x-11 text-subtle">A1</span>
            {WAVE.map((w, i) => (
              <span key={i} className="wv flex-1" style={{ height: `${w.h}%`, background: "#2E5470", animationDelay: `${w.d}s` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-line">
        {items.map((j) => (
          <div key={j.id} className="row flex flex-col md:flex-row gap-3 md:gap-8 py-7 px-3 border-b border-line md:items-baseline">
            <div className="md:flex-[0_0_200px] mono text-[12px] text-accent" style={{ letterSpacing: "0.06em" }}>{j.period}</div>
            <div className="md:flex-[1_1_280px] min-w-0">
              <div className="display text-[30px] leading-[1.1]">{j.company}</div>
              <div className="text-subtle text-[14px] mt-1">{j.role}</div>
            </div>
            <p className="md:flex-[2_1_420px] min-w-0 m-0 text-muted text-[15px] leading-[1.65] whitespace-pre-line">{j.description}</p>
            <span className="arr hidden md:inline text-[22px] text-subtle" aria-hidden="true">→</span>
          </div>
        ))}
      </div>
    </section>
  );
}
