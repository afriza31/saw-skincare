"use client";

import { useMemo } from "react";
import { useAppStore } from "@/lib/store";

type Crit = { id: string; name: string; weight: number; type: "benefit" | "cost" };
type Alt = { id: string; code?: string; name: string };
type Score = { altId: string; critId: string; value: number };

function LampIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 21h6M10 17h4M12 2a7 7 0 0 0-4 12c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"
        stroke="black"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function clampWeight(w: number) {
  if (!Number.isFinite(w)) return 0;
  return w < 0 ? 0 : w;
}

function fmt(v: number) {
  // 3 desimal seperti mockup (1.00 juga ok)
  return v.toFixed(3).replace(/\.000$/, ".00");
}

export default function RekomendasiPage() {
  const { criteria, alternatives, scores } = useAppStore();

  const rows = useMemo(() => {
    const crits: Crit[] = (criteria ?? []).map((c: any) => ({
      id: c.id,
      name: c.name,
      type: (c.type ?? "benefit") as "benefit" | "cost",
      weight: clampWeight(Number(c.weight ?? 0)),
    }));

    const alts: Alt[] = (alternatives ?? []).map((a: any) => ({
      id: a.id,
      code: a.code,
      name: a.name,
    }));

    const scs: Score[] = (scores ?? []).map((s: any) => ({
      altId: s.altId,
      critId: s.critId,
      value: Number(s.value ?? 0),
    }));

    // map score untuk lookup cepat
    const map = new Map<string, number>();
    for (const s of scs) map.set(`${s.altId}__${s.critId}`, s.value);

    // keputusan matrix X (alts x crits)
    const X = alts.map((a) => crits.map((c) => map.get(`${a.id}__${c.id}`) ?? 0));

    // cari max & min per kriteria
    const maxPerCrit = crits.map((_, j) => Math.max(...X.map((row) => row[j] ?? 0)));
    const minPerCrit = crits.map((_, j) => {
      const col = X.map((row) => row[j] ?? 0).filter((v) => v > 0);
      return col.length ? Math.min(...col) : 0;
    });

    // normalisasi R
    const R = X.map((row) =>
      row.map((x, j) => {
        const c = crits[j];
        if (!c) return 0;

        if (c.type === "cost") {
          const mn = minPerCrit[j] ?? 0;
          if (mn === 0 || x === 0) return 0;
          return mn / x;
        }

        // benefit
        const mx = maxPerCrit[j] ?? 0;
        if (mx === 0) return 0;
        return x / mx;
      })
    );

    // bobot -> normalize biar aman kalau user isi 100,75,50,25
    const sumW = crits.reduce((acc, c) => acc + clampWeight(c.weight), 0) || 1;
    const W = crits.map((c) => clampWeight(c.weight) / sumW);

    // nilai preferensi V
    const V = R.map((rRow) => rRow.reduce((acc, r, j) => acc + r * (W[j] ?? 0), 0));

    // row output + ranking
    const out = alts.map((a, i) => ({
      alt: a.code ?? a.id,
      name: a.name,
      value: V[i] ?? 0,
    }));

    // ranking desc
    const sorted = [...out].sort((a, b) => b.value - a.value);
    const ranked = sorted.map((it, idx) => ({ ...it, rank: idx + 1 }));

    return ranked;
  }, [criteria, alternatives, scores]);

  return (
    <div className="w-full">
      {/* Title besar */}
      <div className="mb-6">
        <div className="text-3xl md:text-4xl font-black text-slate-900">Hasil Rekomendasi</div>
      </div>

      {/* Panel seperti mockup */}
      <div className="rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.10)] overflow-hidden">
        {/* Header abu */}
        <div className="flex items-center gap-3 bg-[#d7d7d7] px-6 py-4">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/60 border border-black/10">
            <LampIcon size={18} />
          </div>
          <div className="text-lg font-black text-slate-900">Hasil Rekomendasi</div>
        </div>

        <div className="p-6">
          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-black/15">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#7fa8db] text-slate-900">
                  <th className="px-4 py-3 text-center font-black border border-black/25">Alternatif</th>
                  <th className="px-4 py-3 text-center font-black border border-black/25">Nama Produk</th>
                  <th className="px-4 py-3 text-center font-black border border-black/25">Nilai</th>
                  <th className="px-4 py-3 text-center font-black border border-black/25">Rangking</th>
                </tr>
              </thead>

              <tbody className="bg-white">
                {rows.map((r) => (
                  <tr key={r.alt} className="text-slate-900">
                    <td className="px-4 py-2 text-center font-semibold border border-black/25">
                      {r.alt}
                    </td>
                    <td className="px-4 py-2 text-center font-semibold border border-black/25">
                      {r.name}
                    </td>
                    <td className="px-4 py-2 text-center font-semibold border border-black/25">
                      {fmt(r.value)}
                    </td>
                    <td className="px-4 py-2 text-center font-semibold border border-black/25">
                      {r.rank}
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-center text-sm font-semibold text-slate-600" colSpan={4}>
                      Data belum lengkap. Isi Kriteria, Alternatif, dan Penilaian dulu.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* hint kecil */}
          <div className="mt-4 text-xs font-semibold text-slate-600">
            * Nilai dihitung otomatis dari data Penilaian menggunakan metode SAW.
          </div>
        </div>
      </div>
    </div>
  );
}
