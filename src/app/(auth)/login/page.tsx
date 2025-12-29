"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Role = "admin" | "user";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const dummyHint = useMemo(() => "Dummy: admin/admin123 atau user/user123", []);

  const setCookie = (name: string, value: string) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 7}`;
  };

  const handleLogin = () => {
    setErr(null);

    const u = username.trim();
    const p = password;

    let role: Role | null = null;
    if (u === "admin" && p === "admin123") role = "admin";
    if (u === "user" && p === "user123") role = "user";

    if (!role) {
      setErr("Login gagal");
      return;
    }

    localStorage.setItem("session", JSON.stringify({ username: u, role }));
    setCookie("role", role);

    router.push(role === "admin" ? "/dashboard" : "/user/beranda");
  };

  return (
    <div className="min-h-screen bg-[#bfe2ff]">
      {/* Header */}
      <div className="w-full bg-[#eaf5ff]">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-center gap-3">
          <div className="h-20 w-20 rounded-full bg-white shadow flex items-center justify-center overflow-hidden">
            <img
              src="/icon_skincare.png"
              alt="Skincare"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="text-sm md:text-base font-semibold text-slate-800 text-center">
            Sistem Rekomendasi Produk Skincare Halal Berdasarkan Bahan Metode SAW
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left hero */}
          <div className="relative">
            <div className="text-[44px] md:text-[56px] leading-[1.05] font-black verdana text-slate-900">
           {/* span "Sistem Rekomendasi Produk Skincare Halal" */}
                <br />
                  Sistem Rekomendasi Produk Skincare Halal
              <br />
                  
        
              
              {/* ubah dalam span saja */} 
         
              
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="h-56 w-56 rounded-full bg-[#a8d2ff]/60 flex items-center justify-center shadow-inner overflow-hidden">
          <img src="/icon_skincare.png" alt="Skincare" className="h-full w-full object-cover" />
                
              </div>
            </div>
          </div>

          {/* Right card */}
          <div className="flex justify-center lg:justify-end" >
            <div className="w-full max-w-[520px] bg-[#d9d9d9] rounded-3xl shadow-lg px-10 py-10">
              <div className="space-y-6">
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="USERNAME"
                  className="w-full h-14 rounded-full bg-white px-6 text-sm font-medium outline-none shadow-md placeholder:text-slate-500"
                />

                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="PASSWORD"
                  type="password"
                  className="w-full h-14 rounded-full bg-white px-6 text-sm font-medium outline-none shadow-md placeholder:text-slate-500"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleLogin();
                  }}
                />

                <div className="min-h-[20px]">
                  {err ? <div className="text-red-600 text-sm font-semibold">{err}</div> : null}
                </div>

                <div className="flex items-center justify-center gap-10">
                  <button
                    type="button"
                    onClick={() => router.push("/signup")}
                    className="h-12 w-36 rounded-full bg-[#8fbde6] text-white font-bold shadow-md active:scale-[0.99]"
                  >
                    Sign Up
                  </button>

                  <button
                    type="button"
                    onClick={handleLogin}
                    className="h-12 w-36 rounded-full bg-[#8fbde6] text-white font-bold shadow-md active:scale-[0.99]"
                  >
                    Login
                  </button>
                </div>

                <div className="pt-3 text-xs text-slate-700">
                  {dummyHint.split(" ").map((w, i) => (
                    <span
                      key={i}
                      className={w.includes("admin/admin123") || w.includes("user/user123") ? "font-bold" : ""}
                    >
                      {w}{" "}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* end card */}
        </div>
      </div>
    </div>
  );
}
