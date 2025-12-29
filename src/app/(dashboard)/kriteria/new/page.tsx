"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Plus, Save, RotateCcw } from "lucide-react";

const WEIGHTS = [0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0];

export default function KriteriaNewPage() {
  const criteria = useAppStore((s) => s.criteria);
  const upsert = useAppStore((s) => s.upsertCriterion);

  // auto suggest next code: C1..C20
  const codeOptions = useMemo(() => {
    const used = new Set(criteria.map((c) => c.id));
    const opts: string[] = [];
    for (let i = 1; i <= 20; i++) {
      const id = `C${i}`;
      if (!used.has(id)) opts.push(id);
    }
    // fallback kalau sudah penuh
    if (opts.length === 0) opts.push("C21");
    return opts;
  }, [criteria]);

  const defaultId = codeOptions[0] ?? "C5";
  const [id, setId] = useState(defaultId);
  const [name, setName] = useState("");
  const [type, setType] = useState<"benefit" | "cost">("benefit");
  const [weight, setWeight] = useState<number>(0.1);

  const idTaken = useMemo(() => criteria.some((c) => c.id === id.trim()), [criteria, id]);

  const resetForm = () => {
    setId(defaultId);
    setName("");
    setType("benefit");
    setWeight(0.1);
  };

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Data Kriteria"
        crumb={["Dashboard", "Data Kriteria", "Tambah"]}
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Tambah Data Kriteria"
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Plus />
            </div>
          }
        />

        <PanelBody className="grid gap-6">
          {/* Kode Kriteria */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Kode Kriteria</label>
            <div className="relative">
              <select
                className="
                  h-14 w-full appearance-none
                  rounded-2xl border border-slate-200 bg-white
                  px-5 pr-12 text-sm font-bold text-slate-800
                  shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                  outline-none focus:ring-2 focus:ring-offset-2
                "
                value={id}
                onChange={(e) => setId(e.target.value)}
              >
                {codeOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">
                ▾
              </div>
            </div>

            {idTaken && (
              <div className="text-sm font-semibold text-red-700">
                Kode {id.trim()} sudah dipakai.
              </div>
            )}
          </div>

          {/* Nama Kriteria */}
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
              placeholder="Contoh: Komposisi Bahan"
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
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">
                  ▾
                </div>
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
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">
                  ▾
                </div>
              </div>
            </div>
          </div>

          {/* Actions (kanan bawah) */}
          <div className="flex justify-end gap-4 pt-2">
            <Button
              className="h-12 rounded-2xl px-8"
              onClick={() => {
                const cleanId = id.trim();
                const cleanName = name.trim();
                if (!cleanId || !cleanName) return;
                if (idTaken) return;

                upsert({ id: cleanId, name: cleanName, weight, type });
                window.location.href = "/kriteria";
              }}
              disabled={!name.trim() || idTaken}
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
