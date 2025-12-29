import type { Alternative, Criterion, Score, User } from "./types";

export const dummyCriteria: Criterion[] = [
  { id: "C1", name: "Komposisi Bahan", type: "benefit", weight: 0.4 },
  { id: "C2", name: "Logo Halal", type: "benefit", weight: 0.3 },
  { id: "C3", name: "Daftar BPOM", type: "benefit", weight: 0.3 },
  { id: "C4", name: "Status Kandungan", type: "benefit", weight: 0.1 },
];

export const dummyAlternatives: Alternative[] = [
  { id: "A1", name: "Wardah", skinType: "Normal" },
  { id: "A2", name: "Skintific", skinType: "Sensitif" },
  { id: "A3", name: "COSRX", skinType: "Berminyak" },
  { id: "A4", name: "Somethinc", skinType: "Kombinasi" },
];

/**
 * Matriks Keputusan (sesuai mockup matriks)
 * A1: 1 1 1 1
 * A2: 2 3 1 2
 * A3: 3 1 1 3
 * A4: 2 1 2 4
 */
export const dummyScores: Score[] = [
  { altId: "A1", critId: "C1", value: 1 },
  { altId: "A1", critId: "C2", value: 1 },
  { altId: "A1", critId: "C3", value: 1 },
  { altId: "A1", critId: "C4", value: 1 },

  { altId: "A2", critId: "C1", value: 2 },
  { altId: "A2", critId: "C2", value: 3 },
  { altId: "A2", critId: "C3", value: 1 },
  { altId: "A2", critId: "C4", value: 2 },

  { altId: "A3", critId: "C1", value: 3 },
  { altId: "A3", critId: "C2", value: 1 },
  { altId: "A3", critId: "C3", value: 1 },
  { altId: "A3", critId: "C4", value: 3 },

  { altId: "A4", critId: "C1", value: 2 },
  { altId: "A4", critId: "C2", value: 1 },
  { altId: "A4", critId: "C3", value: 2 },
  { altId: "A4", critId: "C4", value: 4 },
];

/**
 * Dummy akun (dipakai untuk login)
 * admin/admin123 -> role admin
 * user/user123   -> role user
 */
export const dummyUsers: User[] = [
  {
    id: "U1",
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: "U2",
    username: "user",
    email: "user@example.com",
    password: "user123",
    role: "user",
  },
];
