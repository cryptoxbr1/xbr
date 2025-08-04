"use client";

import { useQuery } from "@tanstack/react-query";
import * as api from "@/services/blockvisionApi";

export function useNftData(collectionAddress: string) {
  const { data: holders, isLoading: isLoadingHolders, error: errorHolders } = useQuery({
    queryKey: ["collectionHolders", collectionAddress],
    queryFn: () => api.getCollectionHolders(collectionAddress, 1, 100), // Fetch top 100 holders
    enabled: !!collectionAddress,
  });

  const { data: activities, isLoading: isLoadingActivities, error: errorActivities } = useQuery({
    queryKey: ["collectionActivities", collectionAddress],
    queryFn: () => api.getCollectionActivities(collectionAddress, 1, 50), // Fetch recent 50 activities
    enabled: !!collectionAddress,
  });

  return {
    holders,
    isLoadingHolders,
    errorHolders,
    activities,
    isLoadingActivities,
    errorActivities,
  };
}
