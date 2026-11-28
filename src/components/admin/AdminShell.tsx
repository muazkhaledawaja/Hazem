"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const I = (d: React.ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    {d}
  </svg>
);

// Repo naming: "videos" = portfolio projects; "projects" = certificates & internships.
const NAV = [
  { href: "/admin", label: "Dashboard", icon: I(<><rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" /></>) },
  { href: "/admin/videos", label: "Projects", icon: I(<><rect x="2" y="5" width="15" height="14" /><path d="M17 10l5-3v10l-5-3" /></>) },
  { href: "/admin/experience", label: "Experience", icon: I(<><rect x="3" y="7" width="18" height="13" /><path d="M8 7V4h8v3" /></>) },
  { href: "/admin/projects", label: "Certificates", icon: I(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></>) },
  { href: "/admin/cv", label: "CV & profile", icon: I(<><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /></>), also: ["/admin/about", "/admin/contact"] },
  { href: "/admin/skills", label: "Skills", icon: I(<><path d="M4 6h16M4 12h10M4 18h6" /></>) },
  { href: "/admin/posts", label: "Posts", icon: I(<><rect x="4" y="3" width="16" height="18" /><path d="M8 8h8M8 12h8M8 16h5" /></>) },
];

const PROFILE_TABS = [
  ["/admin/cv", "CV"],
  ["/admin/about", "About"],
  ["/admin/contact", "Contact"],
] as const;

export default function AdminShell({ email, children }: { email: string | undefined; children: React.ReactNode }) {
  const path = usePathname();
  const isActive = (n: (typeof NAV)[number]) =>
    n.href === "/admin" ? path === "/admin" : [n.href, ...(n.also ?? [])].some((h) => path.startsWith(h));
  const inProfile = PROFILE_TABS.some(([h]) => path.startsWith(h));

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col md:flex-row">
      <aside className="md:w-[250px] md:shrink-0 md:sticky md:top-0 md:h-screen bg-surface border-b md:border-b-0 md:border-r border-line px-4 py-4 md:py-6 flex flex-col gap-1">
        <Link href="/admin" className="flex items-center gap-2.5 px-3 pb-3 md:pb-7">
          <span className="display text-[24px]">MH</span>
          <span className="mono text-[11px] text-subtle">/ CMS</span>
        </Link>
        <nav className="flex md:flex-col gap-1 overflow-x-auto -mx-1 px-1 pb-1 md:pb-0" aria-label="CMS">
          {NAV.map((n) => {
            const active = isActive(n);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`nav-item flex items-center gap-3 p-3 text-[14px] whitespace-nowrap ${active ? "bg-raised text-accent font-medium" : "text-muted"}`}
              >
                {n.icon}
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block flex-1" />
        <div className="flex md:flex-col gap-1 md:border-t border-line md:pt-2">
          <Link href="/" target="_blank" className="nav-item flex-1 p-3 text-[14px] text-muted whitespace-nowrap">
            View live site ↗
          </Link>
          <form action="/logout" method="post" className="flex-1">
            <button type="submit" className="nav-item w-full text-left p-3 text-[14px] text-muted cursor-pointer" title={email}>
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-[clamp(20px,3vw,48px)] py-8">
        {inProfile && (
          <div role="group" aria-label="Profile section" className="inline-flex border border-line-strong mb-6">
            {PROFILE_TABS.map(([h, l]) => (
              <Link
                key={h}
                href={h}
                className={`px-4 py-2.5 text-[13px] font-medium transition-colors ${path.startsWith(h) ? "bg-accent text-on-accent" : "text-muted hover:text-text"}`}
              >
                {l}
              </Link>
            ))}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
