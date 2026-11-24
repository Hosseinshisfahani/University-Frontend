"use client";

import { usePathname } from "next/navigation";

import { InstituteLinks, InstituteProvider } from "@/features/tenancy/provider";

import StandardRoutes from "./routes";

type StandardConfig = {
  name: string;
  enabled_modules: string[];
  branding?: { logo_url?: string; primary?: string };
  navigation?: { href: string; label: string }[];
};

const MODULE_LINKS: Record<string, { href: string; label: string }> = {
  content: { href: "/blog", label: "نوشته‌ها" },
  shop: { href: "/shop", label: "فروشگاه" },
  lms: { href: "/courses", label: "دوره‌ها" },
  forms: { href: "/forms", label: "فرم‌ها" },
  booking: { href: "/book", label: "نوبت" },
  reviews: { href: "/reviews", label: "نظرها" },
};

export default function StandardShell({
  slug,
  config,
  path,
}: {
  slug: string;
  config: StandardConfig;
  path: string;
}) {
  const pathname = usePathname() || "";
  const marker = `/i/${slug}`;
  const base = pathname === marker || pathname.startsWith(`${marker}/`) ? marker : "";
  const links =
    (config.navigation?.length ? config.navigation : null) ??
    config.enabled_modules
      .map((id) => MODULE_LINKS[id])
      .filter((item): item is { href: string; label: string } => Boolean(item));
  return (
    <InstituteProvider slug={slug}>
      <InstituteLinks base={base}>
        <main
          className="mx-auto min-h-screen max-w-5xl bg-background px-6 py-10 text-foreground"
          style={{ ["--institute-primary" as string]: config.branding?.primary || "#0f766e" }}
        >
          <header className="flex items-center justify-between gap-4 border-b pb-4">
            <h1 className="text-2xl font-semibold">{config.name}</h1>
            <nav className="flex flex-wrap gap-4 text-sm">
              {links.map((item) => (
                <a key={item.href} href={`${base}${item.href}`}>
                  {item.label}
                </a>
              ))}
              <a href={`${base}/appointments`}>نوبت‌های من</a>
              <a href={`${base}/admin/content`}>مدیریت</a>
            </nav>
          </header>
          <StandardRoutes path={path} slug={slug} />
        </main>
      </InstituteLinks>
    </InstituteProvider>
  );
}
