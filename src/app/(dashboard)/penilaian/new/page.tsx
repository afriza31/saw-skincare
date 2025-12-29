"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { useAppStore } from "@/lib/store";
import { Save, X, Plus } from "lucide-react";

const optionsByCriterionId: Record<string, { value: number; label: string }[]> = {
  C1: [
    { value: 1, label: "Mengandung bahan haram/berisiko" },
    { value: 2, label: "Ada bahan meragukan" },
    { value: 3, label: "Komposisi cukup aman" },
    { value: 4, label: "Bebas bahan haram" },
  ],
  C2: [
    { value: 1, label: "Tidak ada logo/sertifikat halal" },
    { value: 2, label: "Klaim halal belum jelas" },
    { value: 3, label: "Logo halal tertera" },
    { value: 4, label: "Sertifikat halal MUI aktif" },
  ],
  C3: [
    { value: 1, label: "Tidak terdaftar BPOM" },
    { value: 2, label: "Informasi BPOM belum valid" },
    { value: 3, label: "Terdaftar BPOM (perlu verifikasi)" },
    { value: 4, label: "Terdaftar Resmi BPOM" },
  ],
  C4: [
    { value: 1, label: "Belum jelas keamanan produk" },
    { value: 2, label: "Aman tapi minim info" },
    { value: 3, label: "Aman & ada info uji" },
    { value: 4, label: "Telah diuji aman dan Dermatology." },
  ],
};

function getOptions(critId: string) {
  return (
    optionsByCriterionId[critId] ?? [
      { value: 1, label: "Sangat rendah" },
      { value: 2, label: "Rendah" },
      { value: 3, label: "Baik" },
      { value: 4, label: "Sangat baik" },
    ]
  );
}

export default function PenilaianNewPage() {
  const alternatives = useAppStore((s) => s.alternatives);
  const criteria = useAppStore((s) => s.criteria);
  const scores = useAppStore((s) => s.scores);
  const bulkUpsertScores = useAppStore((s) => s.bulkUpsertScores);

  const [altId, setAltId] = useState(alternatives[0]?.id ?? "");

  const initialDraft = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of criteria) map[c.id] = 0;
    return map;
  }, [criteria]);

  const [draft, setDraft] = useState<Record<string, number>>(initialDraft);

  const alt = useMemo(() => alternatives.find((a) => a.id === altId), [alternatives, altId]);

  const altHasExistingScores = useMemo(() => {
    if (!altId) return false;
    return scores.some((s) => s.altId === altId && Number(s.value) > 0);
  }, [scores, altId]);

  const canSave = useMemo(() => {
    if (!altId) return false;
    if (criteria.length === 0) return false;
    return criteria.every((c) => Number(draft[c.id] ?? 0) > 0);
  }, [criteria, draft, altId]);

  const selectClass = `
    h-12 w-full appearance-none
    rounded-xl border border-slate-200 bg-white
    px-5 pr-12 text-sm font-semibold text-slate-700
    shadow-[0_10px_18px_rgba(15,23,42,0.12)]
    outline-none
  `;

  const save = () => {
    if (!altId) return;

    if (altHasExistingScores) {
      const ok = confirm("Alternatif ini sudah memiliki penilaian. Timpa (overwrite) penilaian lama?");
      if (!ok) return;
    }

    bulkUpsertScores(
      altId,
      criteria.map((c) => ({ critId: c.id, value: Number(draft[c.id] ?? 0) }))
    );

    window.location.href = "/penilaian";
  };

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Tambah Penilaian"
        crumb={["Dashboard", "Penilaian", "Tambah"]}
        subtitle={alt?.name ? `Produk: ${alt.name}` : undefined}
      />

      <Panel className="max-w-3xl">
        <PanelHeader
          title="Tambah Penilaian"
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Plus />
            </div>
          }
        />

        <PanelBody className="grid gap-6">
          {/* Pilih Produk (di dalam card, biar konsisten) */}
          <div className="grid gap-2">
            <div className="text-sm font-black text-slate-900">Pilih Produk (Alternatif)</div>
            <div className="relative">
              <select className={selectClass} value={altId} onChange={(e) => setAltId(e.target.value)}>
                {alternatives.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id} — {a.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">▾</div>
            </div>

            {altHasExistingScores && (
              <div className="text-xs font-semibold text-amber-700">
                * Produk ini sudah pernah dinilai. Save akan menimpa nilai lama.
              </div>
            )}
          </div>

          {/* Dropdown per kriteria */}
          {criteria.map((c) => {
            const selected = Number(draft[c.id] ?? 0);
            const opts = getOptions(c.id);

            return (
              <div key={c.id} className="grid gap-2">
                <div className="text-sm font-black text-slate-900">
                  {c.id} {c.name}
                </div>

                <div className="relative">
                  <select
                    className={selectClass}
                    value={String(selected)}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, [c.id]: Number(e.target.value) }))
                    }
                  >
                    <option value="0">..Pilih..</option>
                    {opts.map((o) => (
                      <option key={o.value} value={String(o.value)}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">
                    ▾
                  </div>
                </div>
              </div>
            );
          })}

          {/* Divider + Footer tombol di dalam card (seperti screenshot edit) */}
          <div className="mt-2 border-t border-slate-200 pt-5 flex items-center justify-end gap-4">
            <button
              className="
                inline-flex items-center justify-center gap-2
                h-11 rounded-2xl px-8
                bg-[#f0cf73] hover:bg-[#e8c55f]
                text-slate-900 font-black shadow-sm
              "
              type="button"
              onClick={() => (window.location.href = "/penilaian")}
              title="Batal"
            >
              <X size={18} />
              Batal
            </button>

            <button
              className="
                inline-flex items-center justify-center gap-2
                h-11 rounded-2xl px-10
                bg-[#9fd0ea] hover:bg-[#88c5e6]
                text-white font-black shadow-sm
                disabled:opacity-50 disabled:pointer-events-none
              "
              type="button"
              onClick={save}
              disabled={!canSave}
              title="Save"
            >
              <Save size={18} />
              Save
            </button>
          </div>

          {!canSave && (
            <div className="text-xs font-semibold text-slate-500">
              * Pilih produk dan lengkapi semua pilihan sebelum Save.
            </div>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
