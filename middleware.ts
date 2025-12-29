import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const adminOnly = ["/kriteria", "/alternatif", "/penilaian", "/matriks", "/rekomendasi"];
const authRoutes = ["/login", "/signup"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const role = req.cookies.get("role")?.value as "admin" | "user" | undefined;

  const isAuthRoute = authRoutes.some((p) => pathname.startsWith(p));
  const isProtected = !isAuthRoute && !pathname.startsWith("/_next") && pathname !== "/";

  if (isProtected && !role) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (role === "user" && adminOnly.some((p) => pathname.startsWith(p))) {
    const url = req.nextUrl.clone();
    url.pathname = "/user/beranda";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
