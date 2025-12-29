"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/store";
import { Plus, Save, RotateCcw } from "lucide-react";

const skinTypes = ["Normal", "Sensitif", "Berminyak", "Kombinasi"];

export default function AlternatifNewPage() {
  const alternatives = useAppStore((s) => s.alternatives);
  const upsert = useAppStore((s) => s.upsertAlternative);

  const codeOptions = useMemo(() => {
    const used = new Set(alternatives.map((a) => a.id));
    const opts: string[] = [];
    for (let i = 1; i <= 50; i++) {
      const id = `A${i}`;
      if (!used.has(id)) opts.push(id);
    }
    if (opts.length === 0) opts.push("A51");
    return opts;
  }, [alternatives]);

  const defaultId = codeOptions[0] ?? "A5";

  const [id, setId] = useState(defaultId);
  const [name, setName] = useState("");
  const [skinType, setSkinType] = useState(skinTypes[0]);

  const idTaken = useMemo(() => alternatives.some((a) => a.id === id.trim()), [alternatives, id]);

  const resetForm = () => {
    setId(defaultId);
    setName("");
    setSkinType(skinTypes[0]);
  };

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Data Alternatif"
        crumb={["Dashboard", "Data Alternatif", "Tambah"]}
      />

      <Panel className="max-w-5xl">
        <PanelHeader
          title="Tambah Data Alternatif"
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Plus />
            </div>
          }
        />

        <PanelBody className="grid gap-6">
          {/* Kode Alternatif */}
          <div className="grid gap-2">
            <label className="text-base font-black text-slate-900">Kode Alternatif</label>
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
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">▾</div>
            </div>

            {idTaken && (
              <div className="text-sm font-semibold text-red-700">
                Kode {id.trim()} sudah dipakai.
              </div>
            )}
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
              placeholder="Contoh: Wardah / Skintific / COSRX"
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
                const cleanId = id.trim();
                const cleanName = name.trim();
                if (!cleanId || !cleanName) return;
                if (idTaken) return;

                upsert({ id: cleanId, name: cleanName, skinType });
                window.location.href = "/alternatif";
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
