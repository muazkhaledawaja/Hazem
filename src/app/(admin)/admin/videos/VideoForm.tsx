import { Field, TextField, Toggle } from "@/components/admin/Field";
import SubmitButton from "@/components/admin/SubmitButton";
import { FormActions } from "@/components/admin/ui";
import type { Video } from "@/lib/supabase/types";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  video?: Video;
  submitLabel?: string;
};

export default function VideoForm({ action, video, submitLabel = "Save" }: Props) {
  return (
    <form action={action} className="flex flex-col gap-5">
      {video && <input type="hidden" name="id" value={video.id} />}
      <Field label="Title" name="title" required defaultValue={video?.title} />
      <TextField label="Short description" name="description" required defaultValue={video?.description} rows={3} />
      <Field
        label="Video link (YouTube, Vimeo or iframe code)"
        name="embed"
        placeholder="https://"
        defaultValue={video?.embed ?? ""}
        hint="Leave blank to show it as “In post” on the site. YouTube links also supply the thumbnail."
      />
      <div className="flex flex-wrap gap-4">
        <Field
          label="Slug"
          name="slug"
          required
          defaultValue={video?.slug}
          hint="Short unique id, e.g. vigour-gym."
          className="flex-[2_1_220px]"
        />
        <Field
          label="Sort order"
          name="sort_order"
          type="number"
          defaultValue={String(video?.sort_order ?? 0)}
          hint="Lower shows first."
          className="flex-[1_1_120px]"
        />
      </div>
      <Toggle label="Feature as showreel" name="featured" defaultChecked={video?.featured} />
      <div className="border-t border-line pt-5">
        <FormActions cancelHref="/admin/videos">
          <SubmitButton>{submitLabel}</SubmitButton>
        </FormActions>
      </div>
    </form>
  );
}
