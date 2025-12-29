"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { useAppStore } from "@/lib/store";
import { Save, X, Plus } from "lucide-react";

/**
 * Opsi penilaian berbasis skincare halal (sesuai mockup).
 * value = skor numerik (1–4). Kamu bisa ubah ke 1–5 kalau mau.
 */
const optionsByCriterionId: Record<
  string,
  { value: number; label: string }[]
> = {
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
  // fallback generik kalau suatu saat kamu tambah kriteria baru
  return (
    optionsByCriterionId[critId] ?? [
      { value: 1, label: "Sangat rendah" },
      { value: 2, label: "Rendah" },
      { value: 3, label: "Baik" },
      { value: 4, label: "Sangat baik" },
    ]
  );
}

export default function PenilaianDetailPage() {
  const { id } = useParams<{ id: string }>();
  const alternatives = useAppStore((s) => s.alternatives);
  const criteria = useAppStore((s) => s.criteria);
  const scores = useAppStore((s) => s.scores);
  const bulkUpsertScores = useAppStore((s) => s.bulkUpsertScores);

  const alt = alternatives.find((a) => a.id === id);
  if (!alt) return <div>Alternatif tidak ditemukan.</div>;

  // nilai existing
  const initial = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of criteria) {
      map[c.id] = scores.find((x) => x.altId === id && x.critId === c.id)?.value ?? 0;
    }
    return map;
  }, [criteria, scores, id]);

  const [draft, setDraft] = useState<Record<string, number>>(initial);

  const isEditMode = useMemo(() => {
    // kalau ada minimal 1 kriteria sudah terisi > 0, anggap edit
    return Object.values(initial).some((v) => Number(v) > 0);
  }, [initial]);

  const title = isEditMode ? "Edit Penilaian" : "Tambah Penilaian";

  const resetForm = () => setDraft(initial);

  const save = () => {
    bulkUpsertScores(
      alt.id,
      criteria.map((c) => ({ critId: c.id, value: Number(draft[c.id] ?? 0) }))
    );
    window.location.href = "/penilaian";
  };

  const canSave = useMemo(() => {
    // minimal semua kriteria dipilih (value > 0)
    if (criteria.length === 0) return false;
    return criteria.every((c) => Number(draft[c.id] ?? 0) > 0);
  }, [criteria, draft]);

  return (
    <div className="grid gap-4 max-w-3xl">
      <PageHeader
        title={title}
        crumb={["Dashboard", "Penilaian", alt.id]}
        subtitle={`Produk: ${alt.name}`}
      />

      <Panel>
        <PanelHeader
          title={title}
          right={
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
              <Plus />
            </div>
          }
        />

        <PanelBody className="grid gap-5">
          {criteria.map((c) => {
            const opts = getOptions(c.id);
            const selected = Number(draft[c.id] ?? 0);

            return (
              <div key={c.id} className="grid gap-2">
                <div className="text-sm font-black text-slate-900">
                  {c.id} {c.name}
                </div>

                <div className="relative">
                  <select
                    className="
                      h-14 w-full appearance-none
                      rounded-2xl border border-slate-200 bg-white
                      px-5 pr-12 text-sm font-semibold text-slate-700
                      shadow-[0_10px_22px_rgba(15,23,42,0.10)]
                      outline-none focus:ring-2 focus:ring-offset-2
                    "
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

                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-700">
                    ▾
                  </div>
                </div>
              </div>
            );
          })}

          {/* Footer buttons seperti mockup */}
          <div className="mt-2 border-t border-slate-200 pt-4 flex items-center justify-end gap-3">
            <button
              className="
                inline-flex items-center justify-center gap-2
                h-12 rounded-2xl px-8
                bg-yellow-300/90 hover:bg-yellow-300
                text-slate-900 font-black
                shadow-sm border border-yellow-200
              "
              type="button"
              onClick={() => window.location.href = "/penilaian"}
              title="Batal"
            >
              <X size={18} />
              Batal
            </button>

            <button
              className="
                inline-flex items-center justify-center gap-2
                h-12 rounded-2xl px-8
                bg-sky-300 hover:bg-sky-400
                text-white font-black
                shadow-sm border border-sky-200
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

            {/* Optional restart (kalau kamu masih mau, uncomment) */}
            {/* <button
              className="h-12 rounded-2xl px-6 border border-slate-200 bg-white font-black hover:bg-slate-50"
              type="button"
              onClick={resetForm}
            >
              Restart
            </button> */}
          </div>

          {!canSave && (
            <div className="text-xs font-semibold text-slate-500">
              * Lengkapi semua pilihan sebelum Save.
            </div>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
