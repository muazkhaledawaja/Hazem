import { Panel } from "@/components/admin/ui";
import ExperienceForm from "../ExperienceForm";
import { createExperience } from "../actions";

export default function NewExperiencePage() {
  return (
    <Panel eyebrow="NEW ROLE">
      <ExperienceForm action={createExperience} submitLabel="Add role" />
    </Panel>
  );
}
