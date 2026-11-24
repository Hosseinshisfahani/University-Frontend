import StandardShell from "@/templates/standard/shell";

type ConfigResponse = {
  name: string;
  frontend_mode: string;
  enabled_modules: string[];
  branding?: { logo_url?: string; primary?: string };
  navigation?: { href: string; label: string }[];
};

async function loadConfig(slug: string): Promise<ConfigResponse | null> {
  const backend = (process.env.INTERNAL_API_ORIGIN ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  try {
    const response = await fetch(`${backend}/api/v1/institutes/${slug}/config/`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return (await response.json()) as ConfigResponse;
  } catch {
    return null;
  }
}

export default async function StandardInstitutePage({
  params,
}: {
  params: Promise<{ instituteSlug: string; path?: string[] }>;
}) {
  const { instituteSlug, path } = await params;
  const config = await loadConfig(instituteSlug);
  if (!config || config.frontend_mode !== "standard") {
    return <main className="p-10 text-sm">این مرکز از این آدرس در دسترس نیست.</main>;
  }
  return <StandardShell slug={instituteSlug} config={config} path={(path ?? []).join("/")} />;
}
