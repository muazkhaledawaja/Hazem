"use client";

import { useFormStatus } from "react-dom";
import { BTN } from "./btn";

type Props = {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "ghost" | "danger";
};

export default function SubmitButton({ children, pendingLabel = "Saving…", variant = "primary" }: Props) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={BTN[variant]}>
      {pending ? pendingLabel : children}
    </button>
  );
}
