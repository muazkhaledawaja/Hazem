import PageHeader from "@/components/admin/PageHeader";
import { getProjects } from "@/lib/data";
import CertGrid from "./CertGrid";

export default async function CertificatesLayout({ children }: { children: React.ReactNode }) {
  const items = await getProjects();
  return (
    <>
      <PageHeader label="CONTENT / CREDENTIALS" title="Certificates" />
      <div className="flex flex-wrap gap-5 items-start">
        <CertGrid items={items} />
        {children}
      </div>
    </>
  );
}
