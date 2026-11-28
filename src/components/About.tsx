import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import type { AboutContent } from "@/lib/supabase/types";

export default function About({ content }: { content: AboutContent | null }) {
  if (!content) return null;
  const badge = [content.badgeTop, content.badgeBottom].filter(Boolean).join(" · ");
  return (
    <section
      id="about"
      className="flex flex-col md:flex-row gap-[clamp(32px,6vw,96px)] py-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto"
    >
      <div className="md:flex-[1_1_380px] min-w-0">
        <SectionLabel>01 / ABOUT</SectionLabel>
        <div className="relative aspect-[4/5] bg-card border border-line overflow-hidden max-w-md">
          <Image src="/hazem.jpg" alt="Mohamed Hazem" fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover" />
          <span className="absolute left-3.5 top-3 mono text-[11px] bg-bg/70 px-1.5 py-0.5">CAM A</span>
          {badge && <span className="absolute right-3.5 bottom-3 mono text-[11px] bg-bg/70 px-1.5 py-0.5">{badge}</span>}
        </div>
      </div>
      <div className="md:flex-[2_1_520px] min-w-0 flex flex-col justify-center gap-8">
        <h2 className="display m-0" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>
          Crafting stories that <span className="text-accent">move brands</span> forward.
        </h2>
        <p className="m-0 text-[18px] leading-[1.7] text-muted max-w-[640px] whitespace-pre-line">{content.bioPrimary}</p>
        {content.bioSecondary && (
          <p className="m-0 text-[16px] leading-[1.7] text-muted max-w-[640px] whitespace-pre-line">{content.bioSecondary}</p>
        )}
        {content.stats.length > 0 && (
          <div className="flex gap-12 flex-wrap border-t border-line pt-7">
            {content.stats.map((s) => (
              <div key={s.label}>
                <div className="display text-[56px]">{s.value}</div>
                <div className="mono text-[12px] text-subtle" style={{ letterSpacing: "0.1em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
