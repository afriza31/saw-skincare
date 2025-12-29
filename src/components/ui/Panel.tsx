import { cn } from "@/lib/cn";
import { ReactNode } from "react";

export function Panel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]",
        className
      )}
      {...props}
    />
  );
}

export function PanelHeader({
  title,
  right,
  subtitle,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-t-2xl border-b border-slate-200 bg-slate-100 px-5 py-3">
      <div>
        <div className="text-sm font-black text-slate-900">{title}</div>
        {subtitle && <div className="text-xs font-semibold text-slate-600">{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

export function PanelBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...props} />;
}
