import { notFound } from "next/navigation";
import Glass from "@/components/ui/Glass";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Post } from "@/lib/supabase/types";
import PostForm from "../PostForm";
import { updatePost } from "../actions";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAdmin();
  // Admin client: the public RLS policy hides drafts.
  const { data } = await createSupabaseAdminClient()
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  const post = data as Post | null;
  if (!post) notFound();

  return (
    <>
      <PageHeader label="Content" title="Edit post" subtitle={post.title} />
      <Glass className="p-6 sm:p-8">
        <PostForm action={updatePost} post={post} submitLabel="Save changes" />
      </Glass>
    </>
  );
}
