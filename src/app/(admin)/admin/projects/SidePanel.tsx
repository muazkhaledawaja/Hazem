import { Panel } from "@/components/admin/ui";

export default function SidePanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex-[1_1_300px] min-w-0 flex">
      <Panel eyebrow={title}>{children}</Panel>
    </div>
  );
}
