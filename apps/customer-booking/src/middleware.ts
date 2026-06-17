import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const slug = host.split(".")[0];

  const response = NextResponse.next();
  response.headers.set("x-org-slug", slug);
  return response;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
