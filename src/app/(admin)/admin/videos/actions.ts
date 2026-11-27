"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { toEmbedUrl } from "@/lib/embed";

function parseForm(formData: FormData) {
  const rawEmbed = String(formData.get("embed") ?? "").trim();
  const embed = toEmbedUrl(rawEmbed);
  if (rawEmbed && !embed) throw new Error("Embed must be a YouTube/Vimeo link or iframe code");
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    embed,
    featured: formData.get("featured") === "on",
    sort_order: Number(formData.get("sort_order") ?? 0) || 0,
  };
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/videos");
}

export async function createVideo(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const { error } = await supabase.from("videos").insert(parseForm(formData));
  if (error) throw new Error(error.message);
  revalidateAll();
  redirect("/admin/videos");
}

export async function updateVideo(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing video id");
  const { error } = await supabase
    .from("videos")
    .update(parseForm(formData))
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
  redirect("/admin/videos");
}

export async function deleteVideo(formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing video id");
  const { error } = await supabase.from("videos").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll();
}
