import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-semibold",
  secondary: "bg-slate-700 hover:bg-slate-600 text-slate-100",
};

export default function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        "rounded-lg py-2.5 px-4 transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-none",
        variantClasses[variant],
        className,
      ].join(" ")}
      {...rest}
    />
  );
}
