import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import TimelineStrip from "@/components/admin/TimelineStrip";
import { getAbout, getContact, getCv, getExperience, getProjects, getVideos } from "@/lib/data";
import { thumbnailFor } from "@/lib/embed";
import AttentionList, { type Todo } from "./AttentionList";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export default async function AdminDashboardPage() {
  const [certs, experience, videos, about, contact, cv] = await Promise.all([
    getProjects(),
    getExperience(),
    getVideos(),
    getAbout(),
    getContact(),
    getCv(),
  ]);

  const todos: Todo[] = [];
  for (const v of videos.filter((v) => !v.embed))
    todos.push({ title: v.title, sub: "Shown as “In post” — no video link yet", cta: "ADD VIDEO", href: `/admin/videos/${v.id}`, tone: "warning" });
  const noThumb = videos.filter((v) => v.embed && !thumbnailFor(v.embed));
  if (noThumb.length)
    todos.push({
      title: `${plural(noThumb.length, "project")} without a thumbnail`,
      sub: "Only YouTube links supply a still; cards show an empty frame",
      cta: "REVIEW",
      href: `/admin/videos/${noThumb[0].id}`,
      tone: "warning",
    });
  const noScan = certs.filter((c) => !c.image_url);
  if (noScan.length)
    todos.push({
      title: `${plural(noScan.length, "certificate")} without an image`,
      sub: "Upload a flat scan so visitors can view it",
      cta: "UPLOAD",
      href: `/admin/projects/${noScan[0].id}`,
      tone: "warning",
    });
  if (!cv) todos.push({ title: "No CV uploaded", sub: "The Download CV button is hidden on the site", cta: "UPLOAD", href: "/admin/cv", tone: "accent" });
  if (!about) todos.push({ title: "About section is empty", sub: "The About section is hidden on the site", cta: "WRITE", href: "/admin/about", tone: "accent" });
  if (!contact) todos.push({ title: "Contact details missing", sub: "The footer has no email or phone", cta: "ADD", href: "/admin/contact", tone: "accent" });

  const images = certs.filter((c) => c.image_url).map((c) => ({ title: c.title, url: c.image_url!, href: `/admin/projects/${c.id}` }));

  const nCert = certs.filter((c) => c.category === "Certificates").length;
  const nIntern = certs.filter((c) => c.category === "Internships").length;
  const live = videos.filter((v) => v.embed).length;
  const cards = [
    { href: "/admin/videos", label: "PROJECTS", value: String(videos.length), sub: `${live} live · ${videos.length - live} in post` },
    { href: "/admin/experience", label: "EXPERIENCE", value: String(experience.length), sub: experience[0] ? `Latest: ${experience[0].company}` : "No roles yet" },
    { href: "/admin/projects", label: "CERTIFICATES", value: String(certs.length), sub: `${plural(nCert, "certificate")} · ${plural(nIntern, "internship")}` },
    {
      href: "/admin/cv",
      label: "CV",
      value: cv ? "PDF" : "—",
      sub: cv ? `Updated ${new Date(cv.uploaded_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}` : "Not uploaded",
    },
  ];
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-subtle">
        <span className="rec w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
        SITE LIVE · CHANGES PUBLISH ON SAVE
      </div>
      <PageHeader label="" title={`${greet}, Mohamed`} action={{ href: "/", label: "View site ↗" }} />

      <div className="grid gap-4 mb-7" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
        {cards.map((c, i) => (
          <Link key={c.href} href={c.href} className="card-hover fade-sm block bg-card border border-line p-[22px]" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="font-mono text-[11px] tracking-[0.12em] text-subtle">{c.label}</div>
            <div className="display text-[48px] leading-[1.1] mt-2">{c.value}</div>
            <div className="text-[13px] text-muted">{c.sub}</div>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-5 items-start">
        <AttentionList todos={todos} images={images} />
        <section className="flex-[2_1_320px] min-w-0 bg-surface border border-line p-5">
          <h2 className="m-0 mb-4 text-[15px] font-semibold">Quick add</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              ["/admin/videos/new", "+ Project"],
              ["/admin/experience/new", "+ Role"],
              ["/admin/projects", "+ Certificate"],
              ["/admin/cv", "↑ New CV"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="card-hover border border-dashed border-line-strong px-3.5 py-[18px] text-[14px] text-center">
                {label}
              </Link>
            ))}
          </div>
          <h2 className="mt-7 mb-3 text-[15px] font-semibold">Career timeline</h2>
          <TimelineStrip items={experience} height={36} labels={false} />
        </section>
      </div>
    </>
  );
}
