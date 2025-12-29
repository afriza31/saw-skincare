"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

function TopBrand() {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm border border-black/10">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 7c0-2.2 2.2-4 5-4s5 1.8 5 4v2H7V7Z"
            stroke="black"
            strokeWidth="1.6"
          />
          <path
            d="M6 9h12v10c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V9Z"
            stroke="black"
            strokeWidth="1.6"
          />
          <path
            d="M9 13h6"
            stroke="black"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="text-sm font-black text-slate-900">
        Sistem Rekomendasi Profuk Skincare Halal Berdasaarkan Bahan Metode SAW
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const canSubmit = useMemo(() => {
    const ok =
      username.trim().length > 0 &&
      email.trim().length > 0 &&
      password.trim().length > 0 &&
      confirm.trim().length > 0 &&
      password === confirm;
    return ok;
  }, [username, email, password, confirm]);

  return (
    <div className="min-h-screen bg-[#bfe2ff]">
      {/* Top bar */}
      <header className="h-16 border-b border-black/10 bg-white/70 backdrop-blur">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-center px-4">
          <TopBrand />
        </div>
      </header>

      {/* Blue area */}
      <main className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-12">
        {/* left tiny ">" like mockup */}
        <div className="absolute left-6 bottom-10 text-3xl font-black text-black/90 select-none">
          ›
        </div>

        {/* Card */}
        <div className="w-full max-w-xl bg-[#cfcfcf] px-12 py-10 shadow-[0_18px_50px_rgba(0,0,0,0.18)] rounded-3xl">
          <div className="text-center text-lg font-black tracking-wide text-slate-900">
            REGISTER ACCOUNT
          </div>

          <div className="mt-8 space-y-7">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="USERNAME"
              className="h-14 w-full rounded-full bg-white px-7 text-sm font-semibold text-slate-800 placeholder:text-slate-400 shadow-[0_8px_18px_rgba(0,0,0,0.10)] outline-none focus:shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="h-14 w-full rounded-full bg-white px-7 text-sm font-semibold text-slate-800 placeholder:text-slate-400 shadow-[0_8px_18px_rgba(0,0,0,0.10)] outline-none focus:shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              className="h-14 w-full rounded-full bg-white px-7 text-sm font-semibold text-slate-800 placeholder:text-slate-400 shadow-[0_8px_18px_rgba(0,0,0,0.10)] outline-none focus:shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
            />

            {/* di mockup placeholder nya "USERNAME" lagi, tapi aku bikin Confirm Password biar masuk akal */}
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm Password"
              type="password"
              className="h-14 w-full rounded-full bg-white px-7 text-sm font-semibold text-slate-800 placeholder:text-slate-400 shadow-[0_8px_18px_rgba(0,0,0,0.10)] outline-none focus:shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
            />

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                disabled={!canSubmit}
                onClick={() => router.push("/login")}
                className="h-12 w-56 rounded-full bg-[#7fbfe6] text-sm font-semibold text-white shadow-md hover:brightness-95 active:brightness-90 disabled:opacity-50 disabled:pointer-events-none"
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Bottom-left back button like mockup */}
          <div className="mt-10 flex items-center justify-start">
            <Link
              href="/login"
              className="inline-flex h-12 w-20 items-center justify-center rounded-2xl bg-white shadow-[0_10px_24px_rgba(0,0,0,0.14)] border border-black/10 hover:brightness-95 active:brightness-90"
              aria-label="Back to login"
            >
              <span className="text-xl font-black">←</span>
            </Link>
          </div>

          {!canSubmit && confirm.length > 0 && password !== confirm && (
            <div className="mt-4 text-center text-xs font-semibold text-red-600">
              Password dan Confirm Password harus sama.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
