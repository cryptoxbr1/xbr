"use client";

import { useQuery } from "@tanstack/react-query";
import * as api from "@/services/blockvisionApi";

export function useWalletData(address: string) {
  const { data: tokens, isLoading: isLoadingTokens, error: errorTokens } = useQuery({
    queryKey: ["walletTokens", address],
    queryFn: () => api.getAccountTokens(address),
    enabled: !!address,
  });

  const { data: nfts, isLoading: isLoadingNfts, error: errorNfts } = useQuery({
    queryKey: ["walletNfts", address],
    queryFn: () => api.getAccountNfts(address),
    enabled: !!address,
  });

  const { data: activities, isLoading: isLoadingActivities, error: errorActivities } = useQuery({
    queryKey: ["walletActivities", address],
    queryFn: () => api.getAccountActivities(address),
    enabled: !!address,
  });

  return {
    tokens,
    isLoadingTokens,
    errorTokens,
    nfts,
    isLoadingNfts,
    errorNfts,
    activities,
    isLoadingActivities,
    errorActivities,
  };
}
