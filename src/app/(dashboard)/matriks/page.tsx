"use client";

import { useMemo } from "react";
import type { ReactNode } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Calculator } from "lucide-react";
import { useAppStore } from "@/lib/store";

type Matrix = number[][];

function round(n: number, d = 3) {
  const p = Math.pow(10, d);
  return Math.round(n * p) / p;
}

// SESUAI MOCKUP:
// 1 -> 100, 2 -> 75, 3 -> 50, 4 -> 25
function scoreToMockScale(v: number) {
  if (v === 1) return 100;
  if (v === 2) return 75;
  if (v === 3) return 50;
  if (v === 4) return 25;
  return 0;
}

function Ci({ i }: { i: number }) {
  return (
    <span className="italic">
      C<sub>{i}</sub>
    </span>
  );
}

function rCiAi({ ci, ai }: { ci: string; ai: string }) {
  return (
    <span className="italic">
      r<sub>{ci}{ai}</sub>
    </span>
  );
}

function TableShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Panel className="max-w-5xl">
      <PanelHeader
        title={title}
        right={
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 border border-slate-200">
            <Calculator size={18} />
          </div>
        }
      />
      <PanelBody className="overflow-x-auto">{children}</PanelBody>
    </Panel>
  );
}

function StyledTable({
  head,
  rows,
}: {
  head: (string | ReactNode)[];
  rows: (string | number | ReactNode)[][];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#4f83d8] text-white">
            {head.map((h, idx) => (
              <th
                key={idx}
                className="px-4 py-3 font-black border-r border-white/20 last:border-r-0 text-center"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-200">
              {r.map((c, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-center font-semibold text-slate-800 border-r border-slate-200 last:border-r-0"
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MatriksPage() {
  const alternatives = useAppStore((s) => s.alternatives);
  const criteria = useAppStore((s) => s.criteria);
  const scores = useAppStore((s) => s.scores);

  const computed = useMemo(() => {
    const A = alternatives;
    const C = criteria;

    // Matriks keputusan (nilai asli 1..4)
    const raw: Matrix = A.map((a) =>
      C.map((c) => {
        const found = scores.find((x) => x.altId === a.id && x.critId === c.id)?.value ?? 0;
        return Number(found || 0);
      })
    );

    // Matriks nilai keputusan (sesuai mockup: 1->100, 2->75, 3->50, 4->25)
    const nilai: Matrix = raw.map((row) => row.map((v) => (v ? scoreToMockScale(v) : 0)));

    // Bobot kriteria sesuai mockup (100, 75, 50, 25)
    const weightDisplay =
      C.length === 4 ? [100, 75, 50, 25] : Array.from({ length: C.length }, () => 100);

    const sumW = weightDisplay.reduce((a, b) => a + b, 0) || 1;
    const weightNorm = weightDisplay.map((w) => w / sumW);

    // Normalisasi: v / max (benefit style)
    const norm: Matrix = nilai.map((r) => [...r]);

    for (let j = 0; j < C.length; j++) {
      const col = nilai.map((r) => r[j]).filter((v) => v > 0);
      const max = col.length ? Math.max(...col) : 1;

      for (let i = 0; i < A.length; i++) {
        const v = nilai[i][j];
        norm[i][j] = v ? v / max : 0;
      }
    }

    // Ranking (Vi = sum(norm * w))
    const vi = A.map((a, i) => {
      const total = C.reduce((acc, _c, j) => acc + norm[i][j] * weightNorm[j], 0);
      return { altId: a.id, v: total };
    });

    const ranked = [...vi]
      .sort((x, y) => y.v - x.v)
      .map((x, idx) => ({ ...x, rank: idx + 1 }));

    return {
      raw,
      nilai,
      norm,
      weightDisplay,
      ranked,
    };
  }, [alternatives, criteria, scores]);

  const A = alternatives.map((a) => a.id);
  const C = criteria;

  const headCMock = ["Alternatif", ...C.map((_c, idx) => <Ci key={idx} i={idx + 1} />)];

  return (
    <div className="grid gap-4">
      <PageHeader
        title="Matriks Perhitungan"
        crumb={["Dashboard", "Matriks Perhitungan"]}
      />

      <TableShell title="Matriks Keputusan">
        <StyledTable
          head={headCMock}
          rows={A.map((aid, i) => [aid, ...computed.raw[i].map((v) => (v === 0 ? "-" : v))])}
        />
      </TableShell>

      <TableShell title="Bobot Kriteria">
        <StyledTable
          head={C.map((_c, idx) => <Ci key={idx} i={idx + 1} />)}
          rows={[computed.weightDisplay]}
        />
      </TableShell>

      <TableShell title="Matriks nilai Keputusan">
        <StyledTable
          head={headCMock}
          rows={A.map((aid, i) => [aid, ...computed.nilai[i].map((v) => (v === 0 ? "-" : v))])}
        />
      </TableShell>

      <TableShell title="Matriks Normalisasi">
        <StyledTable
          head={[
            "Alternatif",
            ...C.map((c, idx) => (
              <span key={c.id}>
                {rCiAi({ ci: `C${idx + 1}`, ai: `A${idx + 1}` })}
              </span>
            )),
          ]}
          rows={A.map((aid, i) => [
            aid,
            ...computed.norm[i].map((v) => (v === 0 ? "-" : round(v, 2).toFixed(2))),
          ])}
        />
      </TableShell>

      <TableShell title="Matriks Hasil Rekomendasi">
        <StyledTable
          head={[
            "Alternatif",
            <span key="vi" className="italic">
              v<sub>i</sub>
            </span>,
            "Rangking",
          ]}
          rows={computed.ranked.map((r) => [r.altId, round(r.v, 3).toFixed(3), r.rank])}
        />
      </TableShell>
    </div>
  );
}
