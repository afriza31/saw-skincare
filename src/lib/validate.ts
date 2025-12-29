import { Criterion } from "./types";
export function sumWeight(criteria: Criterion[]) {
  return criteria.reduce((s, c) => s + (Number.isFinite(c.weight) ? c.weight : 0), 0);
}
export function isWeightValid(criteria: Criterion[]) {
  const total = sumWeight(criteria);
  return Math.abs(total - 1) < 1e-6;
}
