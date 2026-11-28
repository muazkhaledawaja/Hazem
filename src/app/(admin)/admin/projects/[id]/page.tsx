import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/supabase/types";
import ProjectForm from "../ProjectForm";
import SidePanel from "../SidePanel";
import { updateProject } from "../actions";

export default async function EditCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  const project = data as Project | null;
  if (!project) notFound();

  return (
    <SidePanel title={`EDITING · ${project.title.toUpperCase()}`}>
      <ProjectForm action={updateProject} project={project} submitLabel="Save changes" />
    </SidePanel>
  );
}
