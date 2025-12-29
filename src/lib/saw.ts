import { Alternative, Criterion, Score } from "./types";

export type SAWResult = {
  decisionMatrix: Record<string, Record<string, number>>;
  normalizedMatrix: Record<string, Record<string, number>>;
  weightedMatrix: Record<string, Record<string, number>>;
  totals: Array<{ altId: string; total: number }>;
};

function round(n: number, d = 4) {
  const p = Math.pow(10, d);
  return Math.round(n * p) / p;
}

export function computeSAW(alternatives: Alternative[], criteria: Criterion[], scores: Score[]): SAWResult {
  const decisionMatrix: SAWResult["decisionMatrix"] = {};
  for (const a of alternatives) decisionMatrix[a.id] = {};
  for (const s of scores) decisionMatrix[s.altId][s.critId] = s.value;

  const maxPerC: Record<string, number> = {};
  const minPerC: Record<string, number> = {};
  for (const c of criteria) {
    const values = alternatives.map(a => decisionMatrix[a.id]?.[c.id] ?? 0);
    maxPerC[c.id] = Math.max(...values);
    minPerC[c.id] = Math.min(...values);
  }

  const normalizedMatrix: SAWResult["normalizedMatrix"] = {};
  for (const a of alternatives) {
    normalizedMatrix[a.id] = {};
    for (const c of criteria) {
      const x = decisionMatrix[a.id]?.[c.id] ?? 0;
      const max = maxPerC[c.id] || 1;
      const min = minPerC[c.id] || 1;
      const rij = c.type === "benefit" ? (max === 0 ? 0 : x / max) : (x === 0 ? 0 : min / x);
      normalizedMatrix[a.id][c.id] = round(rij);
    }
  }

  const weightedMatrix: SAWResult["weightedMatrix"] = {};
  for (const a of alternatives) {
    weightedMatrix[a.id] = {};
    for (const c of criteria) {
      weightedMatrix[a.id][c.id] = round((normalizedMatrix[a.id][c.id] ?? 0) * c.weight);
    }
  }

  const totals = alternatives
    .map(a => {
      const total = criteria.reduce((sum, c) => sum + (weightedMatrix[a.id][c.id] ?? 0), 0);
      return { altId: a.id, total: round(total) };
    })
    .sort((x, y) => y.total - x.total);

  return { decisionMatrix, normalizedMatrix, weightedMatrix, totals };
}
