"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import * as api from "@/services/blockvisionApi";

// Assuming the API returns a response with this structure.
interface TxnResponse {
  data: any[];
  page: number;
  size: number;
  total: number;
}

export function useGasData(address: string) {
  return useInfiniteQuery<TxnResponse>({
    queryKey: ["gasData", address],
    queryFn: ({ pageParam = 1 }) => api.getAccountTransactions(address, pageParam, 50), // 50 txs per page
    getNextPageParam: (lastPage, allPages) => {
      // Calculate if there's a next page.
      if (lastPage.page * lastPage.size < lastPage.total) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
    enabled: !!address,
  });
}
