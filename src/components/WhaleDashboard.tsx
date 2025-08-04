"use client";

import { useState, useMemo } from "react";
import { useTokenWhaleData } from "@/hooks/useTokenWhaleData";
import dynamic from "next/dynamic";
import ErrorDisplay from "./ErrorDisplay";

const SkeletonLoader = () => <div className="h-10 bg-secondary rounded animate-pulse w-full mb-2"></div>;

const HolderDistributionChart = dynamic(() => import('@/components/charts/HolderDistributionChart'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-secondary rounded animate-pulse"></div>,
});

const formatBalance = (balance: string, decimals: number): number => {
  if (!balance || !decimals) return 0;
  return Number(BigInt(balance)) / (10 ** decimals);
};

export default function WhaleDashboard() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [inputValue, setInputValue] = useState("");

  const {
    holders, isLoadingHolders, errorHolders,
    activities, isLoadingActivities, errorActivities,
    tokenDetail, isLoadingTokenDetail, errorTokenDetail
  } = useTokenWhaleData(tokenAddress);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(inputValue.trim()){
      setTokenAddress(inputValue.trim());
    }
  };

  const processedData = useMemo(() => {
    if (!holders?.data || !tokenDetail?.data) return { top10ChartData: [], holdersWithPercentage: [] };

    const decimals = tokenDetail.data.decimals;
    const totalSupply = formatBalance(tokenDetail.data.totalSupply, decimals);

    const top10ChartData = holders.data.slice(0, 10).map(holder => ({
        name: holder.owner.slice(0, 6) + '...' + holder.owner.slice(-4),
        quantity: formatBalance(holder.balance, decimals)
    }));

    const holdersWithPercentage = holders.data.map(holder => {
        const balance = formatBalance(holder.balance, decimals);
        return {
            ...holder,
            balanceFormatted: balance,
            percentage: totalSupply > 0 ? (balance / totalSupply) * 100 : 0
        }
    });

    return { top10ChartData, holdersWithPercentage };
  }, [holders, tokenDetail]);

  const isLoading = isLoadingHolders || isLoadingTokenDetail;

  const renderContent = () => {
    if (!tokenAddress) {
        return <div className="text-center text-muted-foreground py-10">Enter a token address to watch the whales.</div>
    }

    if (errorHolders || errorActivities || errorTokenDetail) {
        return <ErrorDisplay message={errorHolders?.message || errorActivities?.message || errorTokenDetail?.message || "Could not fetch token data."} />
    }

    return (
        <>
          <div className="bg-card text-card-foreground p-6 rounded-lg border">
            <h3 className="text-xl font-semibold mb-4">Top 10 Holder Distribution {tokenDetail?.data?.symbol && `(${tokenDetail.data.symbol})`}</h3>
             {isLoading ? <div className="h-[400px] w-full bg-secondary rounded animate-pulse"></div> : <HolderDistributionChart data={processedData.top10ChartData} />}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-card text-card-foreground p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Top 100 Holders</h3>
              <div className="overflow-auto max-h-96">
                {isLoading ? <><SkeletonLoader/><SkeletonLoader/></> : (
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50 sticky top-0">
                      <tr>
                        <th className="px-4 py-2">Holder</th>
                        <th className="px-4 py-2">Quantity</th>
                        <th className="px-4 py-2">% of Supply</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {processedData.holdersWithPercentage.map(holder => (
                        <tr key={holder.owner} className="hover:bg-muted/50">
                          <td className="px-4 py-2 font-medium truncate" title={holder.owner}>{holder.owner}</td>
                          <td className="px-4 py-2">{holder.balanceFormatted.toLocaleString()}</td>
                          <td className="px-4 py-2">{holder.percentage.toFixed(2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
            <div className="bg-card text-card-foreground p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Recent Transfers</h3>
              <ul className="space-y-3 max-h-96 overflow-y-auto">
                {isLoadingActivities ? <><SkeletonLoader/><SkeletonLoader/></> : (
                  activities?.data?.map((activity, index) => (
                    <li key={`${activity.txHash}-${index}`} className="text-xs border-b border-border pb-2 last:border-0">
                      <p className="truncate">From: <span className="font-mono">{activity.from}</span></p>
                      <p className="truncate">To: <span className="font-mono">{activity.to}</span></p>
                       <p>Value: {formatBalance(activity.value, tokenDetail?.data?.decimals || 18).toLocaleString()} {tokenDetail?.data?.symbol}</p>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </>
    )
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter ERC-20 Token Address (e.g., 0x...)"
          className="flex-grow bg-input text-foreground px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-2 px-4 rounded-md transition-colors">
          Search
        </button>
      </form>

      {renderContent()}
    </div>
  );
}
