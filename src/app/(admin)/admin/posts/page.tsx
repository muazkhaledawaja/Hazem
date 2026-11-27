import Link from "next/link";
import { palette as P } from "@/lib/constants";
import Glass from "@/components/ui/Glass";
import PageHeader from "@/components/admin/PageHeader";
import DeleteForm from "@/components/admin/DeleteForm";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Post } from "@/lib/supabase/types";
import { deletePost } from "./actions";

export default async function PostsPage() {
  await requireAdmin();
  // Admin client so drafts are listed too.
  const { data } = await createSupabaseAdminClient()
    .from("posts")
    .select("*")
    .order("sort_order", { ascending: true });
  const posts = (data ?? []) as Post[];

  return (
    <>
      <PageHeader
        label="Content"
        title="Posts"
        subtitle="Images, articles, links and notes."
        action={{ href: "/admin/posts/new", label: "New post" }}
      />

      {posts.length === 0 ? (
        <Glass className="p-8 text-center">
          <p className="text-sm" style={{ color: P.muted }}>
            No posts yet.
          </p>
        </Glass>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <Glass key={post.id} className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {post.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.image_url}
                    alt=""
                    className="w-20 h-14 rounded-lg object-cover shrink-0"
                    style={{ border: `1px solid ${P.border}` }}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] uppercase tracking-[0.15em]"
                      style={{
                        background: `${P.pacific}12`,
                        color: P.pacific,
                        border: `1px solid ${P.pacific}25`,
                      }}
                    >
                      {post.kind}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] uppercase tracking-[0.15em]"
                      style={{
                        background: post.published ? `${P.frozen}12` : `${P.warning}14`,
                        color: post.published ? P.frozen : P.warningText,
                        border: `1px solid ${post.published ? P.frozen : P.warning}40`,
                      }}
                    >
                      {post.published ? "Live" : "Draft"}
                    </span>
                    <span className="text-[10px]" style={{ color: P.muted }}>
                      {post.slug} — #{post.sort_order}
                    </span>
                  </div>
                  <h3 className="font-heading text-base" style={{ color: P.pale, fontWeight: 600 }}>
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-xs mt-1 line-clamp-2" style={{ color: P.text, fontWeight: 300 }}>
                      {post.excerpt}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="px-4 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold"
                    style={{ background: "transparent", color: P.text, border: `1px solid ${P.border}` }}
                  >
                    Edit
                  </Link>
                  <DeleteForm action={deletePost} id={post.id} />
                </div>
              </div>
            </Glass>
          ))}
        </div>
      )}
    </>
  );
}
