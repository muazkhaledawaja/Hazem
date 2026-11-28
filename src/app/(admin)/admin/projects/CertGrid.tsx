"use client";

import Link from "next/link";
import { useState } from "react";
import DeleteForm from "@/components/admin/DeleteForm";
import { CheckedImage } from "@/components/admin/ui";
import type { Project } from "@/lib/supabase/types";
import { deleteProject } from "./actions";

const TABS = ["All", "Certificates", "Internships"] as const;

export default function CertGrid({ items }: { items: Project[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const shown = items.filter((c) => tab === "All" || c.category === tab);
  return (
    <div className="flex-[3_1_520px] min-w-0 flex flex-col gap-4">
      <div role="group" aria-label="Filter" className="self-start flex border border-line-strong">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-[13px] font-medium cursor-pointer transition-colors ${tab === t ? "bg-accent text-on-accent" : "text-muted hover:text-text"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="m-0 p-6 border border-dashed border-line-strong text-[14px] text-muted">Nothing here yet.</p>}
      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
        {shown.map((c) => (
          <article key={c.id} className="card-hover fade-sm bg-surface border border-line has-[[data-broken]]:border-[#7A3A3A]">
            <CheckedImage src={c.image_url} alt={c.title} empty="NO SCAN UPLOADED" />
            <div className="px-4 pt-3.5 pb-4">
              <div className="font-mono text-[10px] tracking-[0.1em] text-accent uppercase">{c.category.replace(/s$/, "")}</div>
              <div className="text-[15px] font-medium mt-1.5 mb-1">{c.title}</div>
              <div className="text-[13px] text-subtle leading-normal">{c.description}</div>
              <div className="flex gap-4 items-center mt-3 text-[13px]">
                <Link href={`/admin/projects/${c.id}`} className="py-1.5 text-muted link-hover">
                  Edit
                </Link>
                <DeleteForm action={deleteProject} id={c.id} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
