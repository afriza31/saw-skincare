"use client";

import Link from "next/link";

export default function UserBerandaPage() {
  return (
    <div className="min-h-screen bg-[#e9edf2]">
      {/* Header */}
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
        {/* Sidebar */}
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
            <Link
              href="/user/beranda"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 font-semibold"
            >
              <span>🏠</span> Beranda
            </Link>
            <Link
              href="/user/rekomendasi"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/30 font-semibold"
            >
              <span>➕</span> Mulai Rekomendasi
            </Link>
            <Link
              href="/user/hasil-rekomendasi"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/30 font-semibold"
            >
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

        {/* Content */}
        <main className="flex-1 px-10 py-10">
          <div className="text-center">
            <div className="text-4xl font-extrabold leading-tight">
              Sistem Rekomendasi Produk Skincare
              <br />
              Halal Metode SAW
            </div>
            <div className="mt-2 text-slate-700">Dapatkan rekomendasi produk skincare halal</div>

            <Link
              href="/user/rekomendasi"
              className="inline-block mt-10 px-12 py-4 rounded-xl bg-[#bfeec0] font-extrabold shadow"
            >
              Mulai Rekomendasi
            </Link>
          </div>

          {/* Card + Table */}
          <div className="mt-14 bg-white rounded-2xl shadow overflow-hidden">
            <div className="bg-[#d9d9d9] px-6 py-4 font-bold flex items-center gap-3">
              <span className="text-xl">💡</span>
              <span className="leading-tight">Hasil<br />Rekomendasi</span>
            </div>

            <div className="p-6">
              <div className="overflow-auto">
                <table className="w-full border border-slate-700">
                  <thead className="bg-[#a9c4e6]">
                    <tr className="text-center font-extrabold">
                      <th className="p-2 border border-slate-700">Kode Alternatif</th>
                      <th className="p-2 border border-slate-700">Umur</th>
                      <th className="p-2 border border-slate-700">Type kulit</th>
                      <th className="p-2 border border-slate-700">Nama Produk</th>
                      <th className="p-2 border border-slate-700">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="text-center bg-white">
                    <tr>
                      <td className="p-2 border border-slate-700 italic font-semibold">A₁</td>
                      <td className="p-2 border border-slate-700 font-semibold">20 Th</td>
                      <td className="p-2 border border-slate-700 font-semibold">Normal</td>
                      <td className="p-2 border border-slate-700 font-semibold">Wardah</td>
                      <td className="p-2 border border-slate-700">
                        <button className="inline-flex items-center gap-2 rounded-xl bg-[#bfeec0] px-6 py-2 font-extrabold shadow">
                          <span className="text-2xl leading-none">＋</span>
                          Tambah
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 text-xs text-slate-600">
                *Ini dummy tampilan dulu, nanti bisa dihubungkan ke hasil SAW.
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
