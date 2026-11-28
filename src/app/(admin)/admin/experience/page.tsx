import { EmptyPanel } from "@/components/admin/EmptyPanel";

export default function ExperiencePage() {
  return <EmptyPanel text="Select a role to edit it, or add a new one." href="/admin/experience/new" cta="+ Add role" />;
}
