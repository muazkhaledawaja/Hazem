import { palette as P } from "@/lib/constants";
import { Field, SelectField, TextField } from "@/components/admin/Field";
import SubmitButton from "@/components/admin/SubmitButton";
import type { Post } from "@/lib/supabase/types";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  post?: Post;
  submitLabel?: string;
};

const KIND_OPTIONS = [
  { value: "image", label: "Image — picture with title & description" },
  { value: "article", label: "Article — full page with long text" },
  { value: "link", label: "Link — card pointing to an external URL" },
  { value: "note", label: "Note — short text card" },
];

export default function PostForm({ action, post, submitLabel = "Save" }: Props) {
  return (
    <form action={action} className="flex flex-col gap-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <SelectField
          label="Type"
          name="kind"
          required
          defaultValue={post?.kind ?? "article"}
          options={KIND_OPTIONS}
        />
        <Field
          label="Slug"
          name="slug"
          required
          defaultValue={post?.slug}
          hint="Unique, used in the article URL: /posts/<slug>."
        />
        <Field
          label="Sort order"
          name="sort_order"
          type="number"
          defaultValue={String(post?.sort_order ?? 0)}
        />
      </div>
      <Field label="Title" name="title" required defaultValue={post?.title} />
      <TextField
        label="Short description"
        name="excerpt"
        defaultValue={post?.excerpt ?? ""}
        rows={2}
        hint="Shown on the card."
      />
      <TextField
        label="Body"
        name="body"
        defaultValue={post?.body ?? ""}
        rows={12}
        hint="Article text. Leave a blank line between paragraphs."
      />

      <div className="flex flex-col gap-3">
        <span
          className="text-[10px] uppercase tracking-[0.2em]"
          style={{ color: P.muted, fontWeight: 500 }}
        >
          Image
        </span>
        {post?.image_url && (
          <div
            className="rounded-xl overflow-hidden"
            style={{
              border: `1px solid ${P.border}`,
              background: P.field,
              aspectRatio: "16 / 10",
              maxWidth: 320,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <input
          name="image"
          type="file"
          accept="image/*"
          className="text-xs px-3 py-2 rounded-xl"
          style={{ background: P.field, border: `1px solid ${P.border}`, color: P.pale }}
        />
        <Field
          label="Or paste an image URL"
          name="image_url"
          defaultValue={post?.image_url ?? ""}
          hint="Upload wins if both are provided. Leave both empty on edit to keep the current image."
        />
      </div>

      <Field
        label="Link URL"
        name="link_url"
        type="url"
        defaultValue={post?.link_url ?? ""}
        hint="For Link posts (or an optional external link on any post)."
      />

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={post?.published ?? true}
          className="w-4 h-4"
          style={{ accentColor: P.pacific }}
        />
        <span
          className="text-[10px] uppercase tracking-[0.2em]"
          style={{ color: P.muted, fontWeight: 500 }}
        >
          Published (uncheck to save as draft)
        </span>
      </label>
      <div className="pt-2">
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}
