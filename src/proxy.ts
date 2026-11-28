import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

function isProtectedAssessmentPath(pathname: string): boolean {
  if (!pathname.startsWith("/lesson/")) return false;
  const segments = pathname.split("/").filter(Boolean); // ["lesson", daySlug, pageSlug]
  const pageSlug = segments[2] ?? "";
  return pageSlug.startsWith("test-") || pageSlug.startsWith("exercises-");
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect only Test and Exercises routes
  if (isProtectedAssessmentPath(pathname)) {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = await verifySessionToken(token);
    if (!session) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/lesson/:path*"],
};
