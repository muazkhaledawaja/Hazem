import { Panel } from "@/components/admin/ui";
import VideoForm from "../VideoForm";
import { createVideo } from "../actions";

export default function NewVideoPage() {
  return (
    <Panel eyebrow="NEW PROJECT">
      <VideoForm action={createVideo} submitLabel="Create project" />
    </Panel>
  );
}
