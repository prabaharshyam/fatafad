import { NextResponse, type NextRequest } from "next/server";
import { COMPARES, INDUSTRIES, POSTS } from "@/lib/pages";
import { TOOLS } from "@/lib/tools";

const SETS: Record<string, readonly { slug: string }[]> = { for: INDUSTRIES, compare: COMPARES, guides: POSTS, tools: TOOLS };

/** The website is public. The tool and its API routes spend money, so they need one shared password in production. */
export function proxy(req: NextRequest) {
  const [, area, slug] = req.nextUrl.pathname.split("/");
  // Unknown addresses in these sections get a true 404 rather than a page that says "not found" with a 200.
  if (area in SETS) return SETS[area].some((x) => x.slug === slug) ? NextResponse.next() : NextResponse.rewrite(new URL("/no-such-page", req.url));
  const pass = process.env.APP_PASSWORD;
  if (!pass) {
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    return new NextResponse("Set APP_PASSWORD on the server to open this app.", { status: 503 });
  }
  const [kind, value] = (req.headers.get("authorization") ?? "").split(" ");
  if (kind === "Basic" && value) {
    let given = "";
    try { given = atob(value); } catch {}
    if (given.slice(given.indexOf(":") + 1) === pass) return NextResponse.next();
  }
  return new NextResponse("Password needed.", { status: 401, headers: { "www-authenticate": 'Basic realm="Fatafad"' } });
}
export const config = { matcher: ["/(for|compare|guides|tools)/:slug+", "/app/:path*", "/api/((?!lead$).*)"] };
