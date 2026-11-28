import Link from "next/link";
import { BTN } from "./btn";

type Props = {
  label: string;
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
};

export default function PageHeader({ label, title, subtitle, action }: Props) {
  return (
    <header className="flex flex-wrap gap-4 justify-between items-end mb-7">
      <div>
        <div className="mono text-[11px] text-subtle">{label}</div>
        <h1 className="display m-0 mt-2 text-[clamp(32px,4vw,44px)]">{title}</h1>
        {subtitle && <p className="text-[14px] text-muted mt-2 mb-0">{subtitle}</p>}
      </div>
      {action && (
        <Link href={action.href} className={BTN.primary}>
          {action.label}
        </Link>
      )}
    </header>
  );
}
