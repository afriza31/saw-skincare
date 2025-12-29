import { NextResponse } from "next/server";
import { dummyUsers } from "@/lib/dummy";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const username = String(body?.username ?? "");
  const password = String(body?.password ?? "");

  const user = dummyUsers.find((u) => u.username === username && u.password === password);
  if (!user) {
    return NextResponse.json({ ok: false, message: "Username / password salah" }, { status: 401 });
  }

  const res = NextResponse.json({
    ok: true,
    user: { id: user.id, name: user.name, username: user.username, role: user.role },
  });

  res.cookies.set("saw_auth", "1", { path: "/", httpOnly: true });
  res.cookies.set("saw_role", user.role, { path: "/", httpOnly: true });
  res.cookies.set("saw_name", encodeURIComponent(user.name), { path: "/", httpOnly: true });

  return res;
}
