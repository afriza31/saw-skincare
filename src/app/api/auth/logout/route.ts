import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("saw_auth", "", { path: "/", expires: new Date(0) });
  res.cookies.set("saw_role", "", { path: "/", expires: new Date(0) });
  res.cookies.set("saw_name", "", { path: "/", expires: new Date(0) });
  return res;
}
