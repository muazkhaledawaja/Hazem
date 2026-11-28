import ProjectForm from "./ProjectForm";
import SidePanel from "./SidePanel";
import { createProject } from "./actions";

export default function CertificatesPage() {
  return (
    <SidePanel title="ADD CERTIFICATE">
      <ProjectForm action={createProject} submitLabel="Add to site" />
    </SidePanel>
  );
}
