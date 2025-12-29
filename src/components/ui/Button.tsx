"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

type V = "primary" | "secondary" | "danger" | "ghost";

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: V }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition " +
    "focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none";

  const variants: Record<V, string> = {
    primary:
      "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] focus:ring-[var(--primary)] shadow-sm",
    secondary:
      "bg-[var(--info)] text-white hover:opacity-90 focus:ring-[var(--info)] shadow-sm",
    danger:
      "bg-[var(--danger)] text-white hover:opacity-90 focus:ring-[var(--danger)] shadow-sm",
    ghost:
      "bg-transparent hover:bg-slate-100 text-slate-700 focus:ring-slate-300",
  };

  return <button className={cn(base, variants[variant], className)} {...props} />;
}
