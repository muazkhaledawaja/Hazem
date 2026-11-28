import SectionLabel from "@/components/ui/SectionLabel";
import type { CvRow, Project } from "@/lib/supabase/types";

// Repo "projects" table holds certificates & internships.
export default function Credentials({ items, cv }: { items: Project[]; cv: CvRow | null }) {
  if (!items.length && !cv) return null;
  const kind = (c: string) => c.replace(/s$/i, "").toUpperCase();
  return (
    <section id="credits" className="pb-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto">
      <SectionLabel>04 / END CREDITS — CERTIFICATES</SectionLabel>
      <div className="flex flex-col md:flex-row gap-6 justify-between md:items-end mb-10">
        <h2 className="display m-0" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>Credentials</h2>
        {cv && (
          <a
            href={cv.file_url}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="self-start md:self-auto px-5 py-3.5 border border-line-strong text-[14px] link-hover"
          >
            ↓ Download CV (
            {new Date(cv.uploaded_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })})
          </a>
        )}
      </div>
      {items.length > 0 && (
        <ul className="border-t border-line list-none m-0 p-0">
          {items.map((c) => {
            const body = (
              <>
                <span className="md:flex-[0_0_140px] mono text-[11px] text-subtle" style={{ letterSpacing: "0.1em" }}>
                  {kind(c.category)}
                </span>
                <span className="md:flex-[1_1_300px] text-[18px] font-medium">{c.title}</span>
                <span className="md:flex-[1_1_260px] text-muted text-[14px]">{c.description}</span>
                {c.image_url && (
                  <span className="arr font-mono text-[12px] text-subtle">
                    VIEW <span aria-hidden="true">→</span>
                  </span>
                )}
              </>
            );
            const cls = "row flex flex-col md:flex-row gap-2 md:gap-6 md:items-center py-[22px] px-3";
            return (
              <li key={c.id} className="border-b border-line">
                {c.image_url ? (
                  <a href={c.image_url} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
