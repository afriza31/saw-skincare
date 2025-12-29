"use client";

import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Table } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Plus, Pencil, Trash2, ClipboardList } from "lucide-react";

export default function AlternatifPage() {
  const alternatives = useAppStore((s) => s.alternatives);
  const del = useAppStore((s) => s.deleteAlternative);

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Data Alternatif"
        crumb={["Dashboard", "Data Alternatif"]}
        subtitle="Kelola data produk skincare (alternatif) dan jenis kulit targetnya."
        right={
          <Link href="/alternatif/new">
            <Button className="h-11 rounded-2xl px-5">
              <Plus size={18} />
              Tambah Alternatif
            </Button>
          </Link>
        }
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Data Alternatif"
          subtitle="Produk skincare yang akan dibandingkan"
          right={
            <div className="hidden sm:flex items-center gap-2 text-xs font-black text-slate-600">
              <ClipboardList size={16} />
              Total: {alternatives.length} alternatif
            </div>
          }
        />

        <PanelBody>
          <Table>
            <thead>
              <tr>
                <th className="th-muted w-[70px] text-center">NO</th>
                <th className="th-muted w-[170px] text-center">Kode Alternatif</th>
                <th className="th-muted">Nama Produk</th>
                <th className="th-muted w-[170px] text-center">Jenis Kulit</th>
                <th className="th-muted w-[160px] text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {alternatives.map((a, idx) => (
                <tr key={a.id}>
                  <td className="text-center font-black">{idx + 1}</td>
                  <td className="text-center font-black">{a.id}</td>
                  <td className="font-semibold text-slate-800">{a.name}</td>
                  <td className="text-center font-semibold text-slate-700">
                    {a.skinType ?? "-"}
                  </td>
                  <td className="text-center">
                    <div className="inline-flex items-center gap-2">
                      <Link href={`/alternatif/${a.id}/edit`} aria-label="Edit">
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
                          if (confirm(`Hapus alternatif ${a.id}? (skor terkait akan ikut terhapus)`)) del(a.id);
                        }}
                      >
                        <Trash2 size={18} className="text-white" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {alternatives.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500 font-semibold">
                    Belum ada alternatif. Klik <b>Tambah Alternatif</b>.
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
