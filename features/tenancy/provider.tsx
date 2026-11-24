"use client";

import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import { fetchCapabilities } from "./api";
import type { InstituteCapabilities } from "./types";

type InstituteState = {
  slug: string;
  capabilities: InstituteCapabilities | null;
  enabledModules: string[];
  isLoading: boolean;
};

const InstituteContext = createContext<InstituteState | null>(null);

type LinkState = { href: (path: string) => string };
const LinkContext = createContext<LinkState>({ href: (path) => path });

export function InstituteLinks({
  base,
  children,
}: {
  base: string;
  children: React.ReactNode;
}) {
  const href = (path: string) => {
    const suffix = path.startsWith("/") ? path : `/${path}`;
    return `${base}${suffix === "/" ? "" : suffix}` || "/";
  };
  return <LinkContext.Provider value={{ href }}>{children}</LinkContext.Provider>;
}

export function useInstituteHref(): (path: string) => string {
  return useContext(LinkContext).href;
}

export function InstituteProvider({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const query = useQuery({
    queryKey: ["tenancy", "capabilities", slug],
    queryFn: () => fetchCapabilities(slug),
    staleTime: 60_000,
  });
  const value: InstituteState = {
    slug,
    capabilities: query.data ?? null,
    enabledModules: query.data?.enabled_modules ?? [],
    isLoading: query.isLoading,
  };
  return <InstituteContext.Provider value={value}>{children}</InstituteContext.Provider>;
}

export function useInstitute(): InstituteState {
  const value = useContext(InstituteContext);
  if (!value) {
    throw new Error("useInstitute must be used inside InstituteProvider");
  }
  return value;
}
