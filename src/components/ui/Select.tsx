"use client";
import * as React from "react";

export function Select({
  label,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-semibold">{label}</span>
      <select className="h-11 rounded-xl border border-neutral-300 bg-white px-3 outline-none focus:ring-2 focus:ring-offset-2" {...props}>
        {children}
      </select>
    </label>
  );
}
