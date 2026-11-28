"use client";

import { useState } from "react";

const LABEL = "flex flex-col gap-2 text-[13px] text-muted";

function Label({ label, required }: { label: string; required?: boolean }) {
  return (
    <span>
      {label}
      {required && <span className="text-accent"> *</span>}
    </span>
  );
}

function Hint({ children }: { children?: React.ReactNode }) {
  return children ? <span className="text-[12px] text-subtle">{children}</span> : null;
}

type BaseProps = {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  hint?: string;
  className?: string;
};

export function Field({ label, name, defaultValue, required, type = "text", placeholder, hint, className }: BaseProps) {
  return (
    <label className={`${LABEL} ${className ?? ""}`}>
      <Label label={label} required={required} />
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="cr-input"
      />
      <Hint>{hint}</Hint>
    </label>
  );
}

type TextAreaProps = Omit<BaseProps, "type"> & { rows?: number; counter?: number };

/** `counter` shows a live "n / max" count (display only — no limit enforced server-side). */
export function TextField({ label, name, defaultValue, required, placeholder, hint, rows = 4, counter }: TextAreaProps) {
  const [len, setLen] = useState((defaultValue ?? "").length);
  return (
    <div className="flex flex-col gap-2">
      <label className={LABEL}>
        <Label label={label} required={required} />
        <textarea
          name={name}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          rows={rows}
          onChange={counter ? (e) => setLen(e.target.value.length) : undefined}
          className="cr-input resize-y leading-[1.6]"
        />
      </label>
      {(hint || counter) && (
        <div className="flex justify-between gap-4 text-[12px] text-subtle">
          <span>{hint}</span>
          {counter && (
            <span className={len > counter ? "text-warning" : undefined} aria-live="polite">
              {len} / {counter}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

type SelectProps = {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  options: { value: string; label: string }[];
  className?: string;
};

export function SelectField({ label, name, defaultValue, required, options, className }: SelectProps) {
  return (
    <label className={`${LABEL} ${className ?? ""}`}>
      <Label label={label} required={required} />
      <select name={name} defaultValue={defaultValue} required={required} className="cr-input">
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Checkbox styled as a switch. Still a native checkbox, so forms post `name=on`. */
export function Toggle({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-3 text-[14px] cursor-pointer py-2">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        className="relative w-11 h-6 rounded-full bg-line-strong transition-colors peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-accent peer-focus-visible:outline-offset-2 after:absolute after:top-[3px] after:left-[3px] after:w-[18px] after:h-[18px] after:rounded-full after:bg-text after:transition-[left] after:duration-300 after:ease-[cubic-bezier(.2,.8,.2,1)] peer-checked:after:left-[23px]"
        aria-hidden="true"
      />
      {label}
    </label>
  );
}
