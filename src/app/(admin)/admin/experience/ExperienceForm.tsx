import { Field, TextField } from "@/components/admin/Field";
import SubmitButton from "@/components/admin/SubmitButton";
import { FormActions } from "@/components/admin/ui";
import type { ExperienceRow } from "@/lib/supabase/types";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  item?: ExperienceRow;
  submitLabel?: string;
};

export default function ExperienceForm({ action, item, submitLabel = "Save" }: Props) {
  return (
    <form action={action} className="flex flex-col gap-[18px]">
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="flex flex-wrap gap-4">
        <Field label="Company" name="company" required defaultValue={item?.company} className="flex-[1_1_220px]" />
        <Field label="Role / title" name="role" required defaultValue={item?.role} className="flex-[1_1_220px]" />
      </div>
      <div className="flex flex-wrap gap-4">
        <Field
          label="Period"
          name="period"
          required
          defaultValue={item?.period}
          placeholder="e.g. Oct 2025 – Feb 2026, or Jun 2026 – Present"
          hint="Use month + year so the timeline can place it."
          className="flex-[2_1_260px]"
        />
        <Field
          label="Sort order"
          name="sort_order"
          type="number"
          defaultValue={String(item?.sort_order ?? 0)}
          hint="Lower shows first."
          className="flex-[1_1_120px]"
        />
      </div>
      <TextField
        label="Description"
        name="description"
        required
        defaultValue={item?.description}
        rows={5}
        counter={400}
        hint="Shown on the site as one paragraph"
      />
      <div className="border-t border-line pt-[18px]">
        <FormActions cancelHref="/admin/experience">
          <SubmitButton>{submitLabel}</SubmitButton>
        </FormActions>
      </div>
    </form>
  );
}
