import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);
const IN_HOST = /(^|\.)systemfriendly\.in(:\d+)?$/;
const COM_HOST = /(^|\.)systemfriendly\.com(:\d+)?$/;
// Migration switch: set NEXT_PUBLIC_V2_ON_COM=1 on Vercel (Production) and redeploy to serve the v2 site on systemfriendly.com.
// Unset it to roll back to the old site without touching code.
const V2_ON_COM = process.env.NEXT_PUBLIC_V2_ON_COM === "1" || process.env.V2_ON_COM === "1";

export default function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const isIn = IN_HOST.test(host);
  // Once the switch is on, the two addresses swap: .com serves v2, and .in serves the old site (kept out of search engines)
  // until the dedicated .in site is built. Until then (switch off), .in serves v2 and .com serves the old site.
  if (isIn && V2_ON_COM) {
    const res = intl(req) as NextResponse;
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
  if (!isIn && !(V2_ON_COM && COM_HOST.test(host))) return intl(req);

  // v2 is served at the root of systemfriendly.in (kept out of search engines) until the switch is on, then at systemfriendly.com.
  let res: NextResponse;
  const path = req.nextUrl.pathname;
  if (path === "/" || !(path === "/v2" || path.startsWith("/v2/") || path === "/en" || path.startsWith("/en/"))) {
    // every .in address maps onto the v2 site: /products -> /en/v2/products
    const url = req.nextUrl.clone();
    url.pathname = "/en/v2" + (path === "/" ? "" : path);
    res = NextResponse.rewrite(url);
  } else {
    res = intl(req) as NextResponse;
  }
  if (isIn) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
