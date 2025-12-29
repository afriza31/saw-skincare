"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Save, RotateCcw, Pencil } from "lucide-react";

const WEIGHTS = [0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0];

export default function KriteriaEditPage() {
  const { id } = useParams<{ id: string }>();

  const criteria = useAppStore((s) => s.criteria);
  const upsert = useAppStore((s) => s.upsertCriterion);

  const current = useMemo(() => criteria.find((c) => c.id === id), [criteria, id]);
  const [name, setName] = useState(current?.name ?? "");
  const [type, setType] = useState<"benefit" | "cost">(current?.type ?? "benefit");
  const [weight, setWeight] = useState<number>(current?.weight ?? 0.1);

  if (!current) return <div>Kriteria tidak ditemukan.</div>;

  const resetForm = () => {
    setName(current.name);
    setType(current.type);
    setWeight(current.weight);
  };

  return (
    <div className="grid gap-4">
      <PageHeader title="Data Kriteria" crumb={["Dashboard", "Data Kriteria", "Edit"]} />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Edit Data Kriteria"
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Pencil />
            </div>
          }
        />

        <PanelBody className="grid gap-6">
          {/* Kode (disabled) */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Kode Kriteria</label>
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

          {/* Nama */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Nama Kriteria</label>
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
            />
          </div>

          {/* Type & Bobot (2 kolom) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-base font-black text-slate-900">Type</label>
              <div className="relative">
                <select
                  className="
                    h-14 w-full appearance-none
                    rounded-2xl border border-slate-200 bg-white
                    px-5 pr-12 text-sm font-bold text-slate-800
                    shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                    outline-none focus:ring-2 focus:ring-offset-2
                  "
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                >
                  <option value="benefit">Benefit</option>
                  <option value="cost">Cost</option>
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">▾</div>
              </div>
            </div>

            <div className="grid gap-2">
              <label className="text-base font-black text-slate-900">Bobot kriteria</label>
              <div className="relative">
                <select
                  className="
                    h-14 w-full appearance-none
                    rounded-2xl border border-slate-200 bg-white
                    px-5 pr-12 text-sm font-bold text-slate-800
                    shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                    outline-none focus:ring-2 focus:ring-offset-2
                  "
                  value={String(weight)}
                  onChange={(e) => setWeight(Number(e.target.value))}
                >
                  {WEIGHTS.map((w) => (
                    <option key={w} value={String(w)}>{w}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">▾</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-2">
            <Button
              className="h-12 rounded-2xl px-8"
              onClick={() => {
                const cleanName = name.trim();
                if (!cleanName) return;
                upsert({ id, name: cleanName, type, weight });
                window.location.href = "/kriteria";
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
