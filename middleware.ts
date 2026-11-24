import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function normalizeHost(hostHeader: string): string {
  return hostHeader.split(":")[0].toLowerCase().replace(/^www\./, "");
}

function envHost(value: string | undefined): string {
  return (value ?? "").trim().toLowerCase().replace(/^www\./, "");
}

function isLoopback(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1";
}

function isSharedPath(pathname: string): boolean {
  const prefixes = [
    "/api",
    "/media",
    "/login",
    "/register",
    "/forgot-password",
    "/_next",
    "/static",
    "/fonts",
  ];
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function isPsyPath(pathname: string): boolean {
  return (
    pathname === "/psy" ||
    pathname.startsWith("/psy/") ||
    pathname === "/patient" ||
    pathname.startsWith("/patient/") ||
    pathname === "/therapist" ||
    pathname.startsWith("/therapist/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  );
}

function psyPublicOrigin(): string {
  const origin = (process.env.NEXT_PUBLIC_PSY_ORIGIN ?? "").replace(/\/$/, "");
  if (origin) return origin;
  const host = envHost(process.env.NEXT_PUBLIC_PSY_HOST);
  return host ? `https://${host}` : "";
}

export function middleware(request: NextRequest) {
  const universityHost = envHost(process.env.NEXT_PUBLIC_UNIVERSITY_HOST);
  const psyHost = envHost(process.env.NEXT_PUBLIC_PSY_HOST);

  if (!universityHost && !psyHost) {
    return NextResponse.next();
  }

  const host = normalizeHost(request.headers.get("host") ?? "");
  if (isLoopback(host)) {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;
  if (isSharedPath(pathname)) {
    return NextResponse.next();
  }

  if (psyHost && host === psyHost) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/psy";
      return NextResponse.rewrite(url);
    }
    if (isPsyPath(pathname)) {
      return NextResponse.next();
    }
    return new NextResponse(null, { status: 404 });
  }

  if (universityHost && host === universityHost) {
    if (isPsyPath(pathname)) {
      const origin = psyPublicOrigin();
      if (origin) {
        return NextResponse.redirect(new URL(`${pathname}${search}`, origin));
      }
    }
    return NextResponse.next();
  }

  return resolveOtherHost(request, host, pathname);
}

type ResolveAnswer =
  | { kind: "platform" }
  | { kind: "institute"; slug: string; frontend_mode: string }
  | { kind: "missing" };

const freshAnswers = new Map<string, { at: number; answer: ResolveAnswer }>();
const lastGoodAnswers = new Map<string, { at: number; answer: ResolveAnswer }>();

async function resolveOtherHost(request: NextRequest, host: string, pathname: string) {
  const answer = await cachedResolve(host);
  if (answer === "down") {
    return new NextResponse(null, { status: 503 });
  }
  if (answer.kind !== "institute" || answer.frontend_mode !== "standard") {
    return new NextResponse(null, { status: 404 });
  }
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/i/${answer.slug}` : `/i/${answer.slug}${pathname}`;
  return NextResponse.rewrite(url);
}

async function cachedResolve(host: string): Promise<ResolveAnswer | "down"> {
  const now = Date.now();
  const fresh = freshAnswers.get(host);
  if (fresh && now - fresh.at < 60_000) return fresh.answer;
  const backend = (process.env.INTERNAL_API_ORIGIN ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  try {
    const response = await fetch(`${backend}/api/v1/tenancy/resolve/`, {
      headers: { Host: host, Accept: "application/json" },
      cache: "no-store",
    });
    const answer: ResolveAnswer = response.ok
      ? ((await response.json()) as ResolveAnswer)
      : { kind: "missing" };
    freshAnswers.set(host, { at: now, answer });
    if (answer.kind !== "missing") lastGoodAnswers.set(host, { at: now, answer });
    return answer;
  } catch {
    const stale = lastGoodAnswers.get(host);
    if (stale && now - stale.at < 10 * 60_000) return stale.answer;
    return "down";
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|fonts/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|ttf|woff|woff2)$).*)",
  ],
};
