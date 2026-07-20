import { NextResponse, type NextRequest } from "next/server";
import {
  locales,
  defaultLocale,
  LOCALE_COOKIE,
  isLocale,
  localeForCountry,
  type Locale,
} from "@/lib/i18n/config";

// Decide which locale a request should get, in priority order:
//   1. A previously chosen/remembered locale (cookie).
//   2. Geo-IP country — Vercel injects `x-vercel-ip-country` automatically.
//   3. The Accept-Language header (works everywhere, incl. local dev).
//   4. The default locale (English).
function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  // Vercel geo header. (Cloudflare users could add `cf-ipcountry` here.)
  const country = request.headers.get("x-vercel-ip-country");
  if (country) return localeForCountry(country);

  // Fallback: honour a Hungarian browser preference when there's no geo data.
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  if (accept.startsWith("hu") || accept.includes(",hu")) return "hu";

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Already prefixed with a supported locale? Let it through.
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  // Remember the choice so detection only runs once.
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // Run on everything except API routes, Next internals, and static assets
  // (files with an extension like .svg/.jpg/.ico, plus the public folder).
  matcher: ["/((?!api|_next/static|_next/image|.*\\.).*)"],
};
