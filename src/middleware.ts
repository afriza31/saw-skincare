import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// admin-only routes (JANGAN masukkan "/user" di sini, karena itu area user dan bikin redirect loop)
const adminOnly = ["/kriteria", "/alternatif", "/penilaian", "/matriks", "/data-user", "/rekomendasi"];

const authRoutes = ["/login", "/signup"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const role = req.cookies.get("role")?.value as "admin" | "user" | undefined;

  const isAuthRoute = authRoutes.some((p) => pathname.startsWith(p));
  const isPublic = pathname === "/" || pathname.startsWith("/_next") || pathname === "/favicon.ico";
  const isProtected = !isAuthRoute && !isPublic;

  // Kalau belum login, lempar ke /login untuk semua route protected
  if (isProtected && !role) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // USER tidak boleh masuk halaman admin
  if (role === "user" && adminOnly.some((p) => pathname.startsWith(p))) {
    const url = req.nextUrl.clone();
    url.pathname = "/user/beranda";
    return NextResponse.redirect(url);
  }

  // ADMIN kalau nyasar ke area user, arahkan ke data-user (sesuai request kamu)
  if (role === "admin" && pathname.startsWith("/user")) {
    const url = req.nextUrl.clone();
    url.pathname = "/data-user";
    return NextResponse.redirect(url);
  }

  // Kalau sudah login, jangan balik ke /login atau /signup
  if (role && isAuthRoute) {
    const url = req.nextUrl.clone();
    url.pathname = role === "admin" ? "/dashboard" : "/user/beranda";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
