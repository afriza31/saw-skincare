"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Save, RotateCcw, Pencil } from "lucide-react";

const skinTypes = ["Normal", "Sensitif", "Berminyak", "Kombinasi"];

export default function AlternatifEditPage() {
  const { id } = useParams<{ id: string }>();

  const alternatives = useAppStore((s) => s.alternatives);
  const upsert = useAppStore((s) => s.upsertAlternative);

  const current = useMemo(() => alternatives.find((a) => a.id === id), [alternatives, id]);

  const [name, setName] = useState(current?.name ?? "");
  const [skinType, setSkinType] = useState(current?.skinType ?? skinTypes[0]);

  if (!current) return <div>Alternatif tidak ditemukan.</div>;

  const resetForm = () => {
    setName(current.name);
    setSkinType(current.skinType ?? skinTypes[0]);
  };

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Data Alternatif"
        crumb={["Dashboard", "Data Alternatif", "Edit"]}
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Edit Data Alternatif"
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Pencil />
            </div>
          }
        />

        <PanelBody className="grid gap-6">
          {/* Kode (disabled) */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Kode Alternatif</label>
            <input
              disabled
              className="
                h-14 w-full
                rounded-2xl border border-slate-200 bg-slate-50
                px-5 text-sm font-black text-slate-700
                shadow-[0_10px_22px_rgba(15,23,42,0.08)]
                outline-none
              "
              value={id}
            />
          </div>

          {/* Nama Produk */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Nama Produk</label>
            <input
              className="
                h-14 w-full
                rounded-2xl border border-slate-200 bg-white
                px-5 text-sm font-semibold text-slate-800
                shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                outline-none focus:ring-2 focus:ring-offset-2
              "
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama produk"
            />
          </div>

          {/* Type Kulit */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Type Kulit</label>
            <div className="relative">
              <select
                className="
                  h-14 w-full appearance-none
                  rounded-2xl border border-slate-200 bg-white
                  px-5 pr-12 text-sm font-bold text-slate-800
                  shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                  outline-none focus:ring-2 focus:ring-offset-2
                "
                value={skinType}
                onChange={(e) => setSkinType(e.target.value)}
              >
                {skinTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">▾</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-2">
            <Button
              className="h-12 rounded-2xl px-8"
              onClick={() => {
                const cleanName = name.trim();
                if (!cleanName) return;
                upsert({ id, name: cleanName, skinType });
                window.location.href = "/alternatif";
              }}
              disabled={!name.trim()}
            >
              <Save size={18} />
              Save
            </Button>

            <Button
              variant="secondary"
              className="h-12 rounded-2xl px-8"
              onClick={resetForm}
              type="button"
            >
              <RotateCcw size={18} />
              Restart
            </Button>
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
