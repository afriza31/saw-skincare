"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Alternative, Criterion, Score, User } from "./types";
import { dummyAlternatives, dummyCriteria, dummyScores, dummyUsers } from "./dummy";

type State = {
  criteria: Criterion[];
  alternatives: Alternative[];
  scores: Score[];
  users: User[];
  currentUser: User | null;

  // auth
  authenticate: (username: string, password: string) => { ok: true; user: User } | { ok: false; message: string };
  logout: () => void;

  // helper
  resetToDummy: () => void;
  
};

export const useAppStore = create<State>()(
  persist(
    (set, get) => ({
      criteria: dummyCriteria,
      alternatives: dummyAlternatives,
      scores: dummyScores,
      users: dummyUsers,
      currentUser: null,

      authenticate: (username, password) => {
        const u = get().users.find(
          (x) => x.username.toLowerCase() === username.trim().toLowerCase() && x.password === password
        );
        if (!u) return { ok: false, message: "Username / password salah" };
        set({ currentUser: u });
        return { ok: true, user: u };
      },

      logout: () => set({ currentUser: null }),

      resetToDummy: () =>
        set({
          criteria: dummyCriteria,
          alternatives: dummyAlternatives,
          scores: dummyScores,
          users: dummyUsers,
          currentUser: null,
        }),
    }),
    {
      name: "saw-dashboard-state",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        criteria: s.criteria,
        alternatives: s.alternatives,
        scores: s.scores,
        users: s.users,
        currentUser: s.currentUser,
      }),
    }
  )
);

/**
 * KALAU kamu pernah punya data lama di localStorage (yang bikin login mismatch),
 * kamu bisa reset cepat dari console atau tombol nanti via:
 * useAppStore.getState().resetToDummy()
 */
