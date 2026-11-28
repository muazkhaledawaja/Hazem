export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="mono text-[12px] text-accent mb-5" style={{ letterSpacing: "0.2em" }}>{children}</div>;
}
