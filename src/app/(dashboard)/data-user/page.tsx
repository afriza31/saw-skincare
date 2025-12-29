"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";

type Session = { username: string; role: "admin" | "user" } | null;

export default function DataUserPage() {
  const users = useAppStore((s) => s.users);
  const removeUser = useAppStore((s) => s.removeUser);

  const [session, setSession] = useState<Session>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("session");
      setSession(raw ? JSON.parse(raw) : null);
    } catch {
      setSession(null);
    }
  }, []);
  

  // (opsional) kalau bukan admin, tetap boleh lihat atau bisa kamu redirect
  // kalau mau strict:
  // useEffect(() => { if (session && session.role !== "admin") window.location.href="/login"; }, [session]);

  const rows = useMemo(() => {
    return (users ?? []).map((u, idx) => ({
      no: idx + 1,
      ...u,
    }));
  }, [users]);

  const canDelete = (username: string) => {
    // Jangan hapus admin yang sedang login (biar aman)
    if (!session) return true;
    if (session.role === "admin" && session.username === username) return false;
    return true;
  };

  return (
    <div className="w-full">
      <div className="text-sm text-slate-500">Dashboard</div>
      <div className="mt-1 text-3xl font-black text-slate-900">Data User</div>

      <div className="mt-6 rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 flex items-center justify-between bg-slate-50 border-b border-slate-200">
          <div>
            <div className="font-bold text-slate-900">Daftar User</div>
            <div className="text-xs text-slate-500">Data akun dummy & user yang tersimpan</div>
          </div>
          <div className="text-sm text-slate-600">
            Total: <b>{rows.length}</b>
          </div>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#2f6fed] text-white">
                  <th className="py-3 px-4 text-left w-[70px]">No</th>
                  <th className="py-3 px-4 text-left">Nama</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-left w-[140px]">Role</th>
                  <th className="py-3 px-4 text-center w-[140px]">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u.id} className="border-t border-slate-200">
                    <td className="py-3 px-4 font-semibold text-slate-900">{u.no}</td>
                    <td className="py-3 px-4 text-slate-900">{u.username}</td>
                    <td className="py-3 px-4 text-slate-700">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 bg-white">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        className={[
                          "inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-bold shadow-sm",
                          canDelete(u.username)
                            ? "bg-red-600 text-white hover:bg-red-700"
                            : "bg-slate-200 text-slate-500 cursor-not-allowed",
                        ].join(" ")}
                        disabled={!canDelete(u.username)}
                        onClick={() => {
                          if (!canDelete(u.username)) return;
                          const ok = confirm(`Hapus user "${u.username}"?`);
                          if (!ok) return;
                          removeUser(u.id);
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-500">
                      Belum ada data user.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-xs text-slate-500">
            * Catatan: tombol hapus menonaktifkan penghapusan akun admin yang sedang login.
          </div>
        </div>
      </div>
    </div>
  );
}
