import { NextResponse, type NextRequest } from "next/server";
import { enFolder, SLUGS } from "@/lib/i18n";

/**
 * One address for everything: www goes to the bare domain, and the old /work
 * addresses (the index and every set and photo under it) go to /sets, path
 * after it and query kept, in a single permanent hop. This lives here rather
 * than in next.config redirects, whose full-URL destination went out on
 * Cloudflare with a literal ":path*" in it.
 *
 * Sets that were renamed keep their old address the same way.
 *
 * Languages: English lives at the bare path and is served from /en; Serbian
 * lives under /sr with its own words (/sr/setovi) and is served from the
 * English folder names underneath. /en/... typed directly goes to the bare
 * path, so there is one address per page.
 */
const RENAMED: Record<string, string> = { "2hot4stage": "dragons-mark" };

/**
 * The bare kestrra.com picks the language. A choice made with the EN · SR
 * switch, or by opening /en, is kept in the "lang" cookie and always wins. Without one, visitors
 * from Serbia and its neighbours get the Serbian home page. Only "/" ever
 * switches: deep links open as linked, and crawlers and link previews are
 * never redirected (they see English, and hreflang points them to /sr).
 */
const SERBIAN_HOME = new Set(["RS", "BA", "ME", "HR", "MK"]);
const NOT_A_PERSON = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|whatsapp|telegram|viber|discord|lighthouse|headless/i;

function wantsSerbian(req: NextRequest) {
  const chosen = req.cookies.get("lang")?.value;
  if (chosen === "sr" || chosen === "en") return chosen === "sr";
  if (NOT_A_PERSON.test(req.headers.get("user-agent") ?? "")) return false;
  return SERBIAN_HOME.has(req.headers.get("cf-ipcountry") ?? "");
}

export function middleware(req: NextRequest) {
  const www = req.headers.get("host") === "www.kestrra.com";
  const { pathname, search } = req.nextUrl;

  const sr = pathname === "/sr" || pathname.startsWith("/sr/");
  const parts = (sr ? pathname.slice(3) : pathname).split("/"); // ["", folder, ...]
  const [, first, second] = parts;

  let changed = false;
  if (first === "work") {
    parts[1] = sr ? SLUGS.sets : "sets";
    changed = true;
  }
  // the Serbian About page was /sr/o-meni until the studio spoke as "we"
  if (sr && first === "o-meni") {
    parts[1] = SLUGS.about;
    changed = true;
  }
  const isSets = sr ? parts[1] === SLUGS.sets : parts[1] === "sets";
  if (isSets && second && Object.hasOwn(RENAMED, second)) {
    parts[2] = RENAMED[second];
    changed = true;
  }
  const fixed = (sr ? "/sr" : "") + parts.join("/");

  // /en and /en/... -> unprefixed. Asking for /en is choosing English, so it is
  // kept like a click on the switch; without that, "/" would send visitors from
  // Serbia straight on to /sr. On www the bare domain comes first (below), since
  // a cookie set on www is not sent to it.
  if (!www && (pathname === "/en" || pathname.startsWith("/en/"))) {
    const rest = fixed.slice(3) || "/";
    const res = NextResponse.redirect(new URL(rest + search, req.nextUrl.origin), 308);
    res.cookies.set("lang", "en", { path: "/", maxAge: 31536000, sameSite: "lax", secure: true });
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  if (www || changed) {
    const base = www ? "https://kestrra.com" : req.nextUrl.origin;
    return NextResponse.redirect(new URL((fixed || "/") + search, base), 308);
  }

  if (pathname === "/" && wantsSerbian(req)) {
    const res = NextResponse.redirect(new URL("/sr" + search, req.nextUrl.origin), 307);
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("Vary", "Cookie");
    return res;
  }

  const url = req.nextUrl.clone();
  if (sr) {
    const word = parts[1];
    if (word) {
      const folder = enFolder(word);
      if (folder) {
        parts[1] = folder;
        url.pathname = "/sr" + parts.join("/");
      } else {
        // an English folder name or an unknown word under /sr: no such page
        url.pathname = "/sr/__404";
      }
    }
    return NextResponse.rewrite(url);
  }
  url.pathname = "/en" + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  // skip _next, api and anything with a dot (public files, sitemap.xml,
  // robots.txt, icons, llms.txt)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
