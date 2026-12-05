import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

const controlBase =
  "block w-full box-border rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 disabled:cursor-not-allowed disabled:bg-slate-100";

export function AdminInput({
  label,
  className = "",
  type,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block w-full">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <span className="relative block">
        <input
          className={`${controlBase} h-12 ${isPassword ? "pr-12" : ""} ${className}`}
          type={isPassword && visible ? "text" : type}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            title={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((current) => !current)}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </span>
    </label>
  );
}

export function AdminTextArea({
  label,
  className = "",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block w-full">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <textarea className={`${controlBase} min-h-24 resize-y py-3 ${className}`} {...props} />
    </label>
  );
}

export function AdminButton({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
}) {
  const variants = {
    primary: "border-primary-600 bg-primary-600 text-white hover:border-primary-700 hover:bg-primary-700",
    secondary: "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50",
    danger: "border-red-200 bg-red-50 text-red-700 hover:border-red-300 hover:bg-red-100",
  };

  return (
    <button
      className={`inline-flex h-11 items-center justify-center rounded-lg border px-5 text-sm font-bold shadow-sm transition focus:outline-none focus:ring-4 focus:ring-primary-500/10 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
