import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const BUCKET = "portfolio-images";

/** Upload `image` file if given, else use pasted `image_url`, else keep existing. */
export async function resolveImageUrl(
  supabase: SupabaseClient,
  formData: FormData,
  existingUrl: string | null
): Promise<string | null> {
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw new Error(`Upload failed: ${error.message}`);
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return data.publicUrl;
  }

  const pasted = String(formData.get("image_url") ?? "").trim();
  if (pasted) return pasted;

  return existingUrl;
}

export async function removeStorageFileFromUrl(
  supabase: SupabaseClient,
  url: string | null
) {
  if (!url) return;
  // Public URL shape: https://<project>.supabase.co/storage/v1/object/public/portfolio-images/<path>
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return;
  const path = url.slice(idx + marker.length);
  if (!path) return;
  await supabase.storage.from(BUCKET).remove([path]);
}
