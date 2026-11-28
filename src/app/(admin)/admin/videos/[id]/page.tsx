import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteForm from "@/components/admin/DeleteForm";
import { Chip, Panel } from "@/components/admin/ui";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Video } from "@/lib/supabase/types";
import VideoForm from "../VideoForm";
import { deleteVideo, updateVideo } from "../actions";

export default async function EditVideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("videos").select("*").eq("id", id).maybeSingle();
  const video = data as Video | null;
  if (!video) notFound();

  return (
    <Panel
      eyebrow={`EDITING · ${video.title.toUpperCase()}`}
      aside={
        <span className="flex items-center gap-3">
          {video.embed ? <Chip tone="accent">LIVE</Chip> : <Chip tone="warning">IN POST</Chip>}
          <Link href="/#work" target="_blank" className="text-[13px] text-muted link-hover">
            Preview on site ↗
          </Link>
        </span>
      }
    >
      <VideoForm action={updateVideo} video={video} submitLabel="Save changes" />
      <DeleteForm action={deleteVideo} id={video.id} label="Delete project" />
    </Panel>
  );
}
