"use client";

import { useWalletData } from "@/hooks/useWalletData";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import ErrorDisplay from "./ErrorDisplay";

const SkeletonLoader = () => <div className="h-8 bg-secondary rounded animate-pulse w-full mb-2"></div>;

const TokenDistributionChart = dynamic(() => import('@/components/charts/TokenDistributionChart'), {
  ssr: false,
  loading: () => <div className="h-[300px] w-full flex items-center justify-center"><SkeletonLoader/></div>,
});


export default function WalletOverview({ address }: { address: string }) {
  const {
    tokens, isLoadingTokens, errorTokens,
    nfts, isLoadingNfts, errorNfts,
    activities, isLoadingActivities, errorActivities,
  } = useWalletData(address);

  if (!address) {
    return <div className="text-center text-muted-foreground py-10">Please enter a wallet address to begin.</div>;
  }

  const pieData = useMemo(() => {
    if (!tokens || !tokens.data) return [];
    const sortedTokens = tokens.data
        .filter(token => parseFloat(token.balance) > 0)
        .sort((a, b) => parseFloat(b.balance) - parseFloat(a.balance));

    return sortedTokens.slice(0, 5).map(token => ({
        name: token.tokenSymbol,
        value: parseFloat(token.balance)
    }));
  }, [tokens]);

  if (errorTokens || errorNfts || errorActivities) {
    return <ErrorDisplay message={errorTokens?.message || errorNfts?.message || errorActivities?.message || "Could not fetch wallet data."} />
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4 break-all">Wallet DNA for {address}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card text-card-foreground p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-4">Token Distribution (Top 5)</h3>
          {isLoadingTokens ? <div className="h-[300px] w-full flex items-center justify-center"><SkeletonLoader/></div> : <TokenDistributionChart data={pieData} />}
        </div>

        <div className="bg-card text-card-foreground p-6 rounded-lg border min-h-[360px]">
          <h3 className="text-xl font-semibold mb-4">Token Holdings</h3>
          {isLoadingTokens ? <><SkeletonLoader /><SkeletonLoader /><SkeletonLoader /></> : (
            <ul className="space-y-3">
              {tokens?.data?.slice(0, 10).map(token => (
                <li key={token.tokenAddress} className="flex justify-between items-center text-sm">
                  <div>
                    <span className="font-bold">{token.tokenName}</span>
                    <span className="text-muted-foreground ml-2">{token.tokenSymbol}</span>
                  </div>
                  <span className="font-mono">{parseFloat(token.balance).toFixed(4)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-card text-card-foreground p-6 rounded-lg border">
        <h3 className="text-xl font-semibold mb-4">NFT Holdings</h3>
        {isLoadingNfts ? <><SkeletonLoader /><SkeletonLoader /></> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {nfts?.data?.slice(0, 12).map(nft => (
              <div key={`${nft.collectionAddress}-${nft.tokenId}`} className="border rounded-lg p-3 text-center">
                <p className="text-sm font-bold truncate">{nft.collectionName}</p>
                <p className="text-xs text-muted-foreground">Token ID: {nft.tokenId}</p>
              </div>
            ))}
             {nfts?.data?.length === 0 && <p className="text-muted-foreground col-span-full text-center">No NFTs found.</p>}
          </div>
        )}
      </div>

      <div className="bg-card text-card-foreground p-6 rounded-lg border">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        {isLoadingActivities ? <><SkeletonLoader /><SkeletonLoader /><SkeletonLoader /></> : (
          <ul className="space-y-3">
             {activities?.data?.slice(0, 10).map((activity, index) => (
                <li key={`${activity.txHash}-${index}`} className="text-sm border-b pb-2 last:border-b-0">
                  <div className="flex justify-between">
                    <span className="font-semibold">{activity.activityType}</span>
                    <span className="text-muted-foreground">{new Date(activity.blockTime).toLocaleString()}</span>
                  </div>
                  <p className="truncate"><span className="font-semibold">Hash:</span> <a href={`https://monad-testnet.blockvision.org/tx/${activity.txHash}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{activity.txHash}</a></p>
                </li>
             ))}
             {activities?.data?.length === 0 && <p className="text-muted-foreground text-center">No activities found.</p>}
          </ul>
        )}
      </div>
    </div>
  );
}
