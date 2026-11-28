import SectionLabel from "@/components/ui/SectionLabel";
import type { SkillGroup } from "@/lib/supabase/types";

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  if (!groups.length) return null;
  return (
    <section id="skills" className="pb-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto">
      <SectionLabel>05 / THE KIT — SKILLS</SectionLabel>
      <h2 className="display m-0 mb-12" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>Tools of the trade</h2>
      <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))" }}>
        {groups.map((g, i) => (
          <div key={g.id} className="bg-surface border border-line p-6">
            <div className="mono text-[11px] text-accent mb-2" style={{ letterSpacing: "0.1em" }}>
              BIN {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="display text-[26px] m-0 mb-4">{g.title}</h3>
            <ul className="list-none m-0 p-0">
              {g.items.map((item) => (
                <li key={item} className="py-2.5 border-b border-line text-muted text-[15px] last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
