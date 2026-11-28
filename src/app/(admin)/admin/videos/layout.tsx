import PageHeader from "@/components/admin/PageHeader";
import { Chip, ListLink } from "@/components/admin/ui";
import { getVideos } from "@/lib/data";
import { thumbnailFor } from "@/lib/embed";

// "videos" table = portfolio projects in the design.
export default async function VideosLayout({ children }: { children: React.ReactNode }) {
  const videos = await getVideos();
  return (
    <>
      <PageHeader label="CONTENT / PORTFOLIO" title="Projects" action={{ href: "/admin/videos/new", label: "+ New project" }} />
      <div className="flex flex-wrap gap-5 items-start">
        <section className="flex-[2_1_360px] min-w-0 bg-surface border border-line">
          <div className="flex justify-between px-4 py-3.5 border-b border-line mono text-[11px] text-subtle" style={{ letterSpacing: "0.1em" }}>
            <span>{videos.length} PROJECTS</span>
            <span>SORTED BY ORDER</span>
          </div>
          {videos.length === 0 && <p className="p-6 text-[14px] text-muted m-0">No projects yet. Add your first one.</p>}
          {videos.map((v) => {
            const thumb = thumbnailFor(v.embed);
            return (
              <ListLink key={v.id} href={`/admin/videos/${v.id}`}>
                <span className="w-[72px] h-10 shrink-0 bg-raised border border-line-strong flex items-center justify-center font-mono text-[9px] text-subtle overflow-hidden">
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={thumb} alt="" className="w-full h-full object-cover" />
                  ) : (
                    "NO STILL"
                  )}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[14px] font-medium truncate">{v.title}</span>
                  <span className="block text-[12px] text-subtle mt-0.5">
                    {v.featured ? "★ Showreel · " : ""}#{v.sort_order} · {v.slug}
                  </span>
                </span>
                {v.embed ? <Chip tone="accent">LIVE</Chip> : <Chip tone="warning">IN POST</Chip>}
              </ListLink>
            );
          })}
        </section>
        {children}
      </div>
    </>
  );
}
