"use client";

import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Table } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Pencil, Plus, ClipboardList } from "lucide-react";

export default function PenilaianListPage() {
  const alternatives = useAppStore((s) => s.alternatives);

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Penilaian"
        crumb={["Dashboard", "Penilaian"]}
        subtitle="Pilih produk (alternatif) untuk mengisi nilai per kriteria."
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Data Penilaian"
          subtitle="Klik edit untuk input nilai SAW"
          right={
            <div className="hidden sm:flex items-center gap-2 text-xs font-black text-slate-600">
              <ClipboardList size={16} />
              Total: {alternatives.length} penilaian
            </div>
          }
        />

        <PanelBody>
          <Table>
            <thead>
              <tr>
                <th className="th-muted w-[70px] text-center">NO</th>
                <th className="th-muted w-[190px] text-center">Kode Alternatif</th>
                <th className="th-muted">Nama Produk</th>
                <th className="th-muted w-[180px] text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {alternatives.map((a, idx) => (
                <tr key={a.id}>
                  <td className="text-center font-black">{idx + 1}</td>
                  <td className="text-center font-black">{a.id}</td>
                  <td className="font-semibold text-slate-800">{a.name}</td>
                  <td className="text-center">
                    <Link href={`/penilaian/${a.id}`}>
                      <button
                        className="inline-flex h-10 w-12 items-center justify-center rounded-xl border border-yellow-200 bg-yellow-200/80 hover:bg-yellow-200 transition"
                        title="Edit penilaian"
                      >
                        <Pencil size={18} className="text-slate-900" />
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}

              {/* Baris tombol +Tambah seperti mockup */}
              <tr>
                <td colSpan={3} className="border-t" />
                <td className="border-t text-center py-4">
                  <Link href="/penilaian/new">
                    <Button className="h-11 rounded-2xl px-5">
                      <Plus size={18} />
                      Tambah
                    </Button>
                  </Link>
                </td>
              </tr>

              {alternatives.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-slate-500 font-semibold">
                    Belum ada alternatif. Klik <b>Tambah</b>.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </PanelBody>
      </Panel>
    </div>
  );
}
