"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/store";
import { hasInstituteRole, type InstituteRole } from "@/features/auth/types";
import { useInstitute } from "./provider";

export function RoleGuard({
  institute,
  roles,
  loginNext,
  denyRedirect,
  deny,
  pendingClassName = "flex min-h-screen items-center justify-center text-foreground/60",
  children,
}: {
  institute: string;
  roles: InstituteRole[];
  loginNext: string;
  denyRedirect?: string;
  deny?: React.ReactNode;
  pendingClassName?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const allowed = roles.some((role) => hasInstituteRole(user, institute, role));

  useEffect(() => {
    if (!isHydrated) return;
    if (!isAuthenticated) {
      router.replace(`/login?next=${encodeURIComponent(pathname || loginNext)}`);
      return;
    }
    if (!allowed && denyRedirect) {
      router.replace(denyRedirect);
    }
  }, [isHydrated, isAuthenticated, allowed, denyRedirect, router, pathname, loginNext]);

  if (!isHydrated || !isAuthenticated || (!allowed && denyRedirect)) {
    return <div className={pendingClassName}>در حال بررسی دسترسی…</div>;
  }
  if (!allowed) return deny ?? null;
  return children;
}

export function ModuleGuard({
  module,
  children,
}: {
  module: string;
  children: React.ReactNode;
}) {
  const { enabledModules, isLoading } = useInstitute();
  if (isLoading) return <p className="mt-8 text-sm opacity-60">در حال بارگذاری…</p>;
  if (!enabledModules.includes(module)) {
    return <p className="mt-8 text-sm">این بخش برای این مرکز فعال نیست.</p>;
  }
  return children;
}
