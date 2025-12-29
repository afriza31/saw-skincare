"use client";

import { useState } from "react";
import Link from "next/link";

const genderOptions = ["Perempuan", "Laki-Laki"] as const;
const ageOptions = ["< 18 Th", "18–21 Th", "22–25 Th", "> 25 TH"] as const;
const skinOptions = ["Normal", "Berminyak", "Kering", "Kombinasi", "Sensitif"] as const;

export default function UserRekomendasiPage() {
  const [gender, setGender] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [skin, setSkin] = useState<string>("");

  return (
    <div className="min-h-screen bg-[#e9edf2]">
      <div className="h-20 bg-white shadow flex items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => history.back()}
            className="h-12 w-12 rounded-xl bg-white shadow flex items-center justify-center text-2xl"
            aria-label="Kembali"
            title="Kembali"
          >
            ‹
          </button>
          <div className="text-3xl font-extrabold">Velisa Amanda Putri</div>
        </div>
        <div className="h-12 w-12 rounded-full bg-black/10 flex items-center justify-center">
          <div className="h-10 w-10 rounded-full bg-black flex items-center justify-center text-white text-sm">
            👤
          </div>
        </div>
      </div>

      <div className="flex">
        <aside className="w-[260px] bg-[#bfe2ff] min-h-[calc(100vh-80px)] px-6 py-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-white/70 flex items-center justify-center">🧴</div>
            <div className="text-sm font-bold leading-tight">
              Sistem Rekomendasi
              <br />
              produk skincare halal
            </div>
          </div>

          <nav className="space-y-3">
            <Link href="/user/beranda" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/30 font-semibold">
              <span>🏠</span> Beranda
            </Link>
            <Link href="/user/rekomendasi" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 font-semibold">
              <span>➕</span> Mulai Rekomendasi
            </Link>
            <Link href="/user/hasil-rekomendasi" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/30 font-semibold">
              <span>💡</span> Hasil Rekomendasi
            </Link>
          </nav>

          <div className="mt-10">
            <button
              onClick={() => {
                localStorage.removeItem("session");
                window.location.href = "/login";
              }}
              className="w-full flex items-center justify-between px-5 py-4 rounded-xl bg-white shadow font-semibold"
            >
              Logout <span className="text-xl">⇢</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 px-10 py-10">
          <div className="text-center">
            <div className="text-4xl font-extrabold leading-tight">
              Sistem Rekomendasi Produk Skincare
              <br />
              Halal Metode SAW
            </div>
            <div className="mt-2 text-slate-700">Dapatkan rekomendasi produk skincare halal</div>
          </div>

          <div className="mt-10 bg-white rounded-2xl shadow p-10">
            <div className="space-y-8">
              <div>
                <div className="text-xl font-extrabold mb-2">Jenis Kelamin</div>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full h-14 rounded-xl border border-slate-200 shadow px-4"
                >
                  <option value=""></option>
                  {genderOptions.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="text-xl font-extrabold mb-2">Usia</div>
                <select
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-14 rounded-xl border border-slate-200 shadow px-4"
                >
                  <option value=""></option>
                  {ageOptions.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="text-xl font-extrabold mb-2">Type Kulit</div>
                <select
                  value={skin}
                  onChange={(e) => setSkin(e.target.value)}
                  className="w-full h-14 rounded-xl border border-slate-200 shadow px-4"
                >
                  <option value=""></option>
                  {skinOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end">
                <Link
                  href="/user/hasil-rekomendasi"
                  className="inline-block px-10 py-4 rounded-xl bg-[#bfeec0] font-extrabold shadow"
                >
                  Rekomendasi
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
