"use client";

import { ChevronLeft, ChevronRight, Search } from "lucide-react";

export default function Topbar({
  collapsed,
  onToggleSidebar,
}: {
  collapsed: boolean;
  onToggleSidebar: () => void;
}) {
  const role =
    typeof window !== "undefined" ? ((localStorage.getItem("role") as any) ?? "admin") : "admin";

  return (
    <header className="sticky top-0 z-10 h-16 border-b border-slate-200 bg-white/90 backdrop-blur px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Toggle sidebar button (seperti mockup) */}
        <button
          onClick={onToggleSidebar}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-white shadow-sm hover:bg-slate-50"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>

        <div className="text-xl font-black text-slate-900">
          {role === "admin" ? "Dashboard" : "Beranda"}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
          <Search size={16} className="text-slate-500" />
          <input
            className="w-64 bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
            placeholder="Cari alternatif / kriteria..."
          />
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-200 font-black text-slate-700">
            {role === "admin" ? "A" : "U"}
          </div>
          <div className="leading-4">
            <div className="text-sm font-black">{role === "admin" ? "Admin" : "User"}</div>
            <div className="text-xs font-semibold text-slate-500">online</div>
          </div>
        </div>
      </div>
    </header>
  );
}
