import { NextResponse, type NextRequest } from "next/server";

/* URL scheme: English lives at the root (/menu), Malayalam under /ml (/ml/menu).
   Both are served by app/[lang]; English requests are rewritten internally to /en.
   A typed /en/... URL is redirected to the clean root version so each page has one address.
   The chosen language is also passed on as a header, for the 404 page (which gets no params). */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const headers = new Headers(req.headers);

  if (pathname === "/ml" || pathname.startsWith("/ml/")) {
    headers.set("x-alba-locale", "ml");
    return NextResponse.next({ request: { headers } });
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  headers.set("x-alba-locale", "en");
  const url = req.nextUrl.clone();
  url.pathname = "/en" + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Everything except Next internals, metadata routes and files with an extension.
  matcher: ["/((?!_next|api|icon\\.png|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|llms\\.txt|.*\\.[a-zA-Z0-9]+$).*)"],
};
