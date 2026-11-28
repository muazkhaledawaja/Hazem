import PageHeader from "@/components/admin/PageHeader";
import TimelineStrip from "@/components/admin/TimelineStrip";
import { ListLink } from "@/components/admin/ui";
import { getExperience } from "@/lib/data";

export default async function ExperienceLayout({ children }: { children: React.ReactNode }) {
  const items = await getExperience();
  return (
    <>
      <PageHeader label="CONTENT / CAREER" title="Experience" action={{ href: "/admin/experience/new", label: "+ Add role" }} />
      <div className="bg-surface border border-line px-5 py-[18px] mb-5">
        <div className="mono text-[10px] text-subtle mb-2 text-center">TIMELINE PREVIEW · CLICK A CLIP</div>
        <TimelineStrip items={items} />
      </div>
      <div className="flex flex-wrap gap-5 items-start">
        <section className="flex-[2_1_340px] min-w-0 bg-surface border border-line">
          {items.length === 0 && <p className="p-6 text-[14px] text-muted m-0">No roles yet. Add your first one.</p>}
          {items.map((r) => (
            <ListLink key={r.id} href={`/admin/experience/${r.id}`} className="items-start">
              <span className="flex-1 min-w-0">
                <span className="block font-mono text-[10px] text-accent tracking-[0.08em] uppercase">{r.period}</span>
                <span className="block text-[15px] font-medium mt-1">{r.company}</span>
                <span className="block text-[13px] text-subtle mt-0.5">{r.role}</span>
              </span>
              <span className="font-mono text-[10px] text-subtle">#{r.sort_order}</span>
            </ListLink>
          ))}
        </section>
        {children}
      </div>
    </>
  );
}
