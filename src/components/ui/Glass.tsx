// Flat bordered surface (legacy name kept for existing admin pages).
export default function Glass({ children, className = "" }: { children: React.ReactNode; className?: string; glow?: boolean }) {
  return <div className={`card-hover bg-surface border border-line ${className}`}>{children}</div>;
}
