"use client";

import { useState, useMemo } from "react";
import { useGasData } from "@/hooks/useGasData";
import dynamic from 'next/dynamic';
import ErrorDisplay from "./ErrorDisplay";

const GasUsageChart = dynamic(() => import('@/components/charts/GasUsageChart'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-secondary rounded animate-pulse"></div>,
});

const SkeletonLoader = () => <div className="h-12 bg-secondary rounded animate-pulse w-full mb-2"></div>;

const weiToEth = (wei: bigint) => {
  return Number(wei) / 1e18;
};

export default function GasAnalyzer() {
  const [address, setAddress] = useState("");
  const [inputValue, setInputValue] = useState("");

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
  } = useGasData(address);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setAddress(inputValue.trim());
    }
  };

  const { totalGasSpent, monthlyData } = useMemo(() => {
    if (!data) return { totalGasSpent: 0, monthlyData: [] };

    const allTxs = data.pages.flatMap(page => page.data);
    let totalGas = 0n; // Use BigInt for calculation
    const monthlyGas: { [key: string]: bigint } = {};

    allTxs.forEach(tx => {
      const gasCost = BigInt(tx.gasUsed) * BigInt(tx.gasPrice);
      totalGas += gasCost;

      const date = new Date(tx.blockTime);
      const month = date.toLocaleString('default', { month: 'short', year: '2-digit' });

      if (monthlyGas[month]) {
        monthlyGas[month] += gasCost;
      } else {
        monthlyGas[month] = gasCost;
      }
    });

    const chartData = Object.entries(monthlyGas)
      .map(([month, gasSpent]) => ({ month, gasSpent: weiToEth(gasSpent) }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

    return { totalGasSpent: weiToEth(totalGas), monthlyData: chartData };
  }, [data]);

  const renderContent = () => {
    if (!address) {
      return <div className="text-center text-muted-foreground py-10">Enter a wallet address to analyze gas consumption.</div>;
    }

    if (error) {
      return <ErrorDisplay message={error.message || "Could not fetch transaction data."} />;
    }

    return (
      <>
        <div className="bg-card text-card-foreground p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-2">Total Gas Spent</h3>
          {isFetching && !data ? <SkeletonLoader /> :
            <p className="text-3xl font-bold text-primary">{totalGasSpent.toFixed(6)} ETH</p>
          }
        </div>
        <div className="bg-card text-card-foreground p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-4">Monthly Gas Usage (ETH)</h3>
          {isFetching && !data ? <div className="h-[400px] w-full bg-secondary rounded animate-pulse"></div> : <GasUsageChart data={monthlyData} />}
        </div>
        {hasNextPage && (
          <div className="flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="bg-secondary hover:bg-secondary/80 text-secondary-foreground font-bold py-2 px-6 rounded-md transition-colors disabled:opacity-50"
            >
              {isFetchingNextPage ? 'Loading more...' : 'Load More Transactions'}
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter Wallet Address (e.g., 0x...)"
          className="flex-grow bg-input px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-2 px-4 rounded-md transition-colors">
          Analyze Gas
        </button>
      </form>

      {renderContent()}
    </div>
  );
}
