"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { removeStorageFileFromUrl, resolveImageUrl } from "@/lib/storage";

const KINDS = ["image", "article", "link", "note"];

function parseForm(formData: FormData) {
  const kind = String(formData.get("kind") ?? "article");
  if (!KINDS.includes(kind)) throw new Error("Invalid post type");
  const optional = (key: string) => String(formData.get(key) ?? "").trim() || null;
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    kind,
    title: String(formData.get("title") ?? "").trim(),
    excerpt: optional("excerpt"),
    body: optional("body"),
    link_url: optional("link_url"),
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order") ?? 0) || 0,
  };
}

function revalidateAll(...slugs: (string | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  for (const slug of slugs) if (slug) revalidatePath(`/posts/${slug}`);
}

export async function createPost(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const payload = parseForm(formData);
  const image_url = await resolveImageUrl(supabase, formData, null);
  const { error } = await supabase.from("posts").insert({ ...payload, image_url });
  if (error) throw new Error(error.message);
  revalidateAll(payload.slug);
  redirect("/admin/posts");
}

export async function updatePost(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing post id");
  const { data: existing } = await supabase
    .from("posts")
    .select("image_url, slug")
    .eq("id", id)
    .maybeSingle();
  const payload = parseForm(formData);
  const image_url = await resolveImageUrl(supabase, formData, existing?.image_url ?? null);
  const { error } = await supabase
    .from("posts")
    .update({ ...payload, image_url })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll(payload.slug, existing?.slug);
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing post id");
  const { data: existing } = await supabase
    .from("posts")
    .select("image_url, slug")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  try {
    await removeStorageFileFromUrl(supabase, existing?.image_url ?? null);
  } catch {
    // Stale storage files are acceptable; don't fail the delete on cleanup.
  }
  revalidateAll(existing?.slug);
}
