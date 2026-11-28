import { Field, SelectField, TextField } from "@/components/admin/Field";
import SubmitButton from "@/components/admin/SubmitButton";
import { FormActions } from "@/components/admin/ui";
import type { Project } from "@/lib/supabase/types";

const CATEGORIES = [
  { value: "Certificates", label: "Certificate" },
  { value: "Internships", label: "Internship" },
];

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  project?: Project;
  submitLabel?: string;
};

// "projects" table = certificates & internships in the design.
export default function ProjectForm({ action, project, submitLabel = "Save" }: Props) {
  return (
    <form action={action} className="flex flex-col gap-4">
      {project && <input type="hidden" name="id" value={project.id} />}
      {/* Accent no longer has a visible use in the redesign; preserve the stored value. */}
      <input type="hidden" name="accent" value={project?.accent ?? "#62b6cb"} />

      <label className="flex flex-col items-center gap-1.5 border border-dashed border-line-strong bg-bg text-muted px-3 py-6 text-[13px] cursor-pointer text-center transition-colors hover:border-accent focus-within:border-accent">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5FB8DC" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
        </svg>
        <span>
          {project?.image_url ? "Replace the scan — " : "Drop a scan or "}
          <span className="text-accent">browse</span>
        </span>
        <span className="text-[12px] text-subtle">Flat scan, not a photo · JPG or PNG · up to 5 MB</span>
        <input name="image" type="file" accept="image/*" className="text-[12px] text-subtle max-w-full mt-1 file:mr-3 file:border-0 file:bg-raised file:text-text file:px-3 file:py-1.5" />
      </label>
      <Field
        label="Or paste an image URL"
        name="image_url"
        defaultValue={project?.image_url ?? ""}
        hint="Upload wins if both are set. Leave both empty on edit to keep the current image."
      />
      <SelectField label="Type" name="category" required defaultValue={project?.category ?? "Certificates"} options={CATEGORIES} />
      <Field label="Organization / title" name="title" required defaultValue={project?.title} placeholder="e.g. London South Bank University" />
      <TextField
        label="What it was for"
        name="description"
        required
        defaultValue={project?.description}
        rows={3}
        placeholder="One line, e.g. 2-week summer school in Mass Communication"
      />
      <Field label="Sort order" name="sort_order" type="number" defaultValue={String(project?.sort_order ?? 0)} hint="Lower shows first." />
      <div className="border-t border-line pt-4">
        <FormActions cancelHref="/admin/projects">
          <SubmitButton>{submitLabel}</SubmitButton>
        </FormActions>
      </div>
    </form>
  );
}
