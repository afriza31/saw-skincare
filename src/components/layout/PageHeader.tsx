"use client";

import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  title,
  crumb = ["Dashboard", title],
  right,
  subtitle,
}: {
  title: string;
  crumb?: string[];
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black text-slate-600">
            {crumb.map((c, i) => (
              <div key={c + i} className="flex items-center gap-2">
                <span>{c}</span>
                {i !== crumb.length - 1 && <ChevronRight size={14} className="opacity-60" />}
              </div>
            ))}
          </div>

          <div className="mt-1 text-3xl font-black tracking-tight text-slate-900">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-sm font-semibold text-slate-600">
              {subtitle}
            </div>
          )}
        </div>

        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
    </div>
  );
}
