import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isCrawlerRequestAllowed } from "./lib/crawler-guard";

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");
  if (isCrawlerRequestAllowed(userAgent, request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  return new NextResponse(
    "Crawling is limited to Space33Bot. See /robots.txt.",
    {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex, nofollow, noarchive",
      },
    },
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt)$).*)",
  ],
};
