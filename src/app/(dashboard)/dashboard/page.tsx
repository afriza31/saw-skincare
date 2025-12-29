"use client";

import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";

import { ClipboardList, ListChecks, Table2, Calculator } from "lucide-react";

const mainMenus = [
  { href: "/kriteria", label: "Data Kriteria", icon: ListChecks },
  { href: "/alternatif", label: "Data Alternatif", icon: ClipboardList },
  { href: "/penilaian", label: "Penilaian", icon: Table2 },
  { href: "/matriks", label: "Matriks Perhitungan", icon: Calculator },
];

export default function DashboardPage() {
  return (
    <div className="grid gap-4">
      <PageHeader
        title="DASBOARD"
        crumb={["Dashboard"]}
        subtitle="Pilih menu utama untuk mulai mengelola data dan perhitungan SAW."
      />

      <Panel>
        <PanelHeader
          title="Menu Utama"
          subtitle="4 akses cepat sesuai desain"
        />
        <PanelBody>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {mainMenus.map((m) => {
              const Icon = m.icon;
              return (
                <Link key={m.href} href={m.href} className="group">
                  <div
                    className="
                      flex items-center gap-4
                      rounded-3xl border border-slate-200 bg-white
                      px-6 py-6
                      shadow-[0_14px_30px_rgba(15,23,42,0.10)]
                      transition
                      group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_36px_rgba(15,23,42,0.14)]
                    "
                  >
                    <div
                      className="
                        grid h-12 w-12 place-items-center
                        rounded-2xl bg-slate-100
                        border border-slate-200
                      "
                    >
                      <Icon size={22} className="text-slate-700" />
                    </div>

                    <div className="font-black text-slate-800">
                      {m.label}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
