"use client";

import { useQuery } from "@tanstack/react-query";
import * as api from "@/services/blockvisionApi";

export function useTokenWhaleData(tokenAddress: string) {
  const { data: holders, isLoading: isLoadingHolders, error: errorHolders } = useQuery({
    queryKey: ["tokenHolders", tokenAddress],
    queryFn: () => api.getTokenHolders(tokenAddress, 1, 100), // Top 100
    enabled: !!tokenAddress,
  });

  const { data: activities, isLoading: isLoadingActivities, error: errorActivities } = useQuery({
    queryKey: ["tokenActivities", tokenAddress],
    queryFn: () => api.getTokenActivities(tokenAddress, 1, 50), // Recent 50
    enabled: !!tokenAddress,
  });

  const { data: tokenDetail, isLoading: isLoadingTokenDetail, error: errorTokenDetail } = useQuery({
      queryKey: ["tokenDetail", tokenAddress],
      queryFn: () => api.getTokenDetail(tokenAddress),
      enabled: !!tokenAddress,
  });

  return {
    holders,
    isLoadingHolders,
    errorHolders,
    activities,
    isLoadingActivities,
    errorActivities,
    tokenDetail,
    isLoadingTokenDetail,
    errorTokenDetail
  };
}
