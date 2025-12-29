"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

export function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-semibold">{label}</span>
      <input
        className={cn("h-11 rounded-xl border border-neutral-300 bg-white px-3 outline-none focus:ring-2 focus:ring-offset-2", props.className)}
        {...props}
      />
    </label>
  );
}
