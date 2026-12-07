import { NextResponse, type NextRequest } from "next/server";

/**
 * Host based routing:
 * - `admin.<site>`  -> serves the Payload admin panel (rewritten to `/admin`)
 * - `<site>/admin`  -> redirected to the admin subdomain
 *
 * Both domains point at the same Vercel deployment.
 */
const ADMIN_HOST = process.env.ADMIN_HOST ?? "admin.nasifjihan.com";
const SITE_HOST = process.env.SITE_HOST ?? "nasifjihan.com";
const ADMIN_PATH = "/admin";

const isAdminPath = (pathname: string) =>
  pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`);

// `request.nextUrl.hostname` resolves to the server's bind host, so the real
// request host has to come from the headers.
const getHostname = (request: NextRequest) =>
  (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = getHostname(request);

  if (hostname === ADMIN_HOST) {
    // Payload's own routes and its API must keep their real paths.
    if (isAdminPath(pathname)) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = `${ADMIN_PATH}${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  const isSiteHost = hostname === SITE_HOST || hostname === `www.${SITE_HOST}`;
  if (isSiteHost && isAdminPath(pathname)) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = ADMIN_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
};
