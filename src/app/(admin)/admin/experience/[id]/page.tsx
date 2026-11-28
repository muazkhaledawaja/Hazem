import { notFound } from "next/navigation";
import DeleteForm from "@/components/admin/DeleteForm";
import { Panel } from "@/components/admin/ui";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ExperienceRow } from "@/lib/supabase/types";
import ExperienceForm from "../ExperienceForm";
import { deleteExperience, updateExperience } from "../actions";

export default async function EditExperiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("experience").select("*").eq("id", id).maybeSingle();
  const item = data as ExperienceRow | null;
  if (!item) notFound();

  return (
    <Panel eyebrow="EDITING ROLE">
      <ExperienceForm action={updateExperience} item={item} submitLabel="Save changes" />
      <DeleteForm action={deleteExperience} id={item.id} label="Delete role" />
    </Panel>
  );
}
