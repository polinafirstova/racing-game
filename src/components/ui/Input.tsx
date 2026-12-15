import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = "",
  id,
  ...rest
}: InputProps) {
  const inputId =
    id ??
    (label ? `input-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);

  return (
    <label className="block" htmlFor={inputId}>
      {label && <span className="text-sm text-slate-300">{label}</span>}
      <input
        id={inputId}
        className={[
          "mt-1 w-full rounded-lg bg-slate-700 border px-3 py-2",
          "focus:outline-none focus:border-emerald-400",
          error ? "border-red-500" : "border-slate-600",
          className,
        ].join(" ")}
        {...rest}
      />
      {error && (
        <span className="mt-1 block text-xs text-red-400">{error}</span>
      )}
    </label>
  );
}
