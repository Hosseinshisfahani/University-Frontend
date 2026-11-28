"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { financeApi } from "./api";

export const financeKeys = {
  wallet: ["finance", "wallet"] as const,
  ledger: (page: number) => ["finance", "ledger", page] as const,
};

export function useWallet() {
  return useQuery({
    queryKey: financeKeys.wallet,
    queryFn: () => financeApi.wallet(),
  });
}

export function useLedger(page: number) {
  return useQuery({
    queryKey: financeKeys.ledger(page),
    queryFn: () => financeApi.ledger(page),
  });
}

export function useVandarInitiate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (amount: number) => financeApi.vandarInitiate(amount),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: financeKeys.wallet });
      window.location.href = data.redirect_url;
    },
  });
}

export function usePayment(id: string | null) {
  return useQuery({
    queryKey: ["finance", "payment", id],
    queryFn: () => financeApi.payment(id as string),
    enabled: Boolean(id),
    refetchInterval: (query) => {
      const current = query.state.data?.status;
      if (!current || current === "created" || current === "pending" || current === "indeterminate") {
        return 2000;
      }
      return false;
    },
  });
}
