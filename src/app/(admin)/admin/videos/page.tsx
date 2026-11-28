import { EmptyPanel } from "@/components/admin/EmptyPanel";

export default function VideosPage() {
  return <EmptyPanel text="Select a project to edit it, or add a new one." href="/admin/videos/new" cta="+ New project" />;
}
