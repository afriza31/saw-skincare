"use client";

import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Table } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Plus, Pencil, Trash2, ClipboardList } from "lucide-react";

export default function KriteriaPage() {
  const criteria = useAppStore((s) => s.criteria);
  const del = useAppStore((s) => s.deleteCriterion);

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Data Kriteria"
        crumb={["Dashboard", "Data Kriteria"]}
        subtitle="Kriteria penilaian untuk rekomendasi produk skincare halal (metode SAW)."
        right={
          <Link href="/kriteria/new">
            <Button className="h-11 rounded-2xl px-5">
              <Plus size={18} />
              Tambah Kriteria
            </Button>
          </Link>
        }
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Data Kriteria"
          subtitle="Atur kriteria, tipe, dan bobot"
          right={
            <div className="hidden sm:flex items-center gap-2 text-xs font-black text-slate-600">
              <ClipboardList size={16} />
              Total: {criteria.length} kriteria
            </div>
          }
        />

        <PanelBody>
          <Table>
            <thead>
              <tr>
                <th className="th-muted w-[70px] text-center">NO</th>
                <th className="th-muted w-[140px] text-center">Kode Kriteria</th>
                <th className="th-muted">Nama Kriteria</th>
                <th className="th-muted w-[140px] text-center">Type</th>
                <th className="th-muted w-[160px] text-center">Bobot Kriteria</th>
                <th className="th-muted w-[160px] text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {criteria.map((c, idx) => (
                <tr key={c.id}>
                  <td className="text-center font-black">{idx + 1}</td>
                  <td className="text-center font-black">{c.id}</td>
                  <td className="font-semibold text-slate-800">{c.name}</td>
                  <td className="text-center font-semibold text-slate-700">
                    {c.type === "benefit" ? "Benefit" : "Cost"}
                  </td>
                  <td className="text-center font-black">{c.weight}</td>
                  <td className="text-center">
                    <div className="inline-flex items-center gap-2">
                      <Link href={`/kriteria/${c.id}/edit`} aria-label="Edit">
                        <button
                          className="inline-flex h-10 w-12 items-center justify-center rounded-xl border border-yellow-200 bg-yellow-200/80 hover:bg-yellow-200 transition"
                          title="Edit"
                        >
                          <Pencil size={18} className="text-slate-900" />
                        </button>
                      </Link>

                      <button
                        className="inline-flex h-10 w-12 items-center justify-center rounded-xl border border-red-200 bg-red-600 hover:bg-red-700 transition"
                        title="Hapus"
                        onClick={() => {
                          if (confirm(`Hapus kriteria ${c.id}? (skor terkait akan ikut terhapus)`)) del(c.id);
                        }}
                      >
                        <Trash2 size={18} className="text-white" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {criteria.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500 font-semibold">
                    Belum ada kriteria. Klik <b>Tambah Kriteria</b>.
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
