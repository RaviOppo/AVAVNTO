import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log("[Middleware] Pathname:", pathname);

  if (pathname === "/login" || pathname === "/" || pathname === "/api/auth/logout") {
    console.log("[Middleware] Allowing public path:", pathname);
    return NextResponse.next();
  }

  const token = request.cookies.get("auth-token")?.value;
  console.log("[Middleware] Token:", token);

  if (!token) {
    console.log("[Middleware] No token, redirecting to login");
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    const response = NextResponse.redirect(loginUrl);
    response.headers.set("x-middleware-redirect", "true");
    return response;
  }

  console.log("[Middleware] Token exists, allowing");
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\.png$|login|api/auth/logout).*)"],
};