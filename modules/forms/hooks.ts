"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useInstitute } from "@/features/tenancy/provider";

import { formsApi } from "./api";

export function useForms() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["forms", slug],
    queryFn: () => formsApi.list(slug),
  });
}

export function useForm(formSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["forms", slug, formSlug],
    queryFn: () => formsApi.one(slug, formSlug),
    enabled: Boolean(formSlug),
  });
}

export function useFormResponses() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["forms", slug, "responses"],
    queryFn: () => formsApi.responses(slug),
    retry: false,
  });
}

export function useSaveForm() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug?: string; data: Parameters<typeof formsApi.create>[1] }) =>
      vars.slug ? formsApi.update(slug, vars.slug, vars.data) : formsApi.create(slug, vars.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forms", slug] });
    },
  });
}
