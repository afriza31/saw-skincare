"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
  LayoutDashboard,
  ListChecks,
  Users,
  ClipboardList,
  Table2,
  Sparkles,
  LogOut,
} from "lucide-react";

type Item = { href: string; label: string; icon: React.ElementType };

const adminMenu: Item[] = [
  { href: "/dashboard", label: "Dasboard", icon: LayoutDashboard },
  { href: "/kriteria", label: "Data Kriteria", icon: ListChecks },
  { href: "/alternatif", label: "Data Alternatif", icon: ClipboardList },
  { href: "/penilaian", label: "Penilaian", icon: Table2 },
  { href: "/matriks", label: "Matriks Perhitungan", icon: Table2 },
  { href: "/rekomendasi", label: "Hasil Rekomendasi", icon: Sparkles },
  { href: "/data-user", label: "Data User", icon: Users },
];

const userMenu: Item[] = [
  { href: "/dashboard", label: "Beranda", icon: LayoutDashboard },
  { href: "/rekomendasi", label: "Hasil Rekomendasi", icon: Sparkles },
];

export default function Sidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  const role: "admin" | "user" =
    typeof window !== "undefined" ? ((localStorage.getItem("role") as any) ?? "admin") : "admin";
  const menu = role === "admin" ? adminMenu : userMenu;

  return (
    <aside
      className={cn(
        "min-h-screen border-r border-slate-200 bg-[var(--sidebar)] p-4 transition-all duration-200",
        collapsed ? "w-[92px]" : "w-[280px]"
      )}
    >
      {/* Logo */}
      <div className={cn("mb-4 flex items-center gap-3 rounded-2xl bg-white/75 p-3 shadow-sm", collapsed && "justify-center")}>
        <img src="/favicon.ico" alt="logo" className="h-12 w-12 rounded-2xl bg-white p-2" />
        {!collapsed && (
          <div>
            <div className="text-sm font-black leading-4">Sistem Rekomendasi</div>
            <div className="text-xs text-slate-600">produk skincare halal</div>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="mb-2 px-2 text-xs font-black tracking-wider text-slate-700">DATA</div>
      )}

      <nav className="grid gap-2">
        {menu.map((m) => {
          const active = pathname === m.href;
          const Icon = m.icon;

          return (
            <Link
              key={m.href}
              href={m.href}
              title={m.label}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-black text-slate-800 hover:bg-[var(--sidebar-2)]/70 transition",
                active && "bg-white shadow-sm",
                collapsed && "justify-center px-2"
              )}
            >
              <span
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-xl",
                  active ? "bg-slate-900 text-white" : "bg-white/70 text-slate-800"
                )}
              >
                <Icon size={18} />
              </span>
              {!collapsed && <span className="leading-5">{m.label}</span>}
            </Link>
          );
        })}

        <button
          title="Logout"
          className={cn(
            "mt-3 flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 text-left text-sm font-black shadow-sm hover:opacity-90",
            collapsed && "justify-center px-2"
          )}
          onClick={() => {
            document.cookie = "role=; path=/; max-age=0";
            localStorage.removeItem("role");
            window.location.href = "/login";
          }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white">
            <LogOut size={18} />
          </span>
          {!collapsed && "Logout"}
        </button>
      </nav>
    </aside>
  );
}
