"use client";

import { useState } from "react";
import { useNftData } from "@/hooks/useNftData";
import ErrorDisplay from "./ErrorDisplay";

const SkeletonLoader = () => <div className="h-10 bg-secondary rounded animate-pulse w-full mb-2"></div>;

export default function NFTInsights() {
  const [collectionAddress, setCollectionAddress] = useState("");
  const [inputValue, setInputValue] = useState("");

  const { holders, isLoadingHolders, errorHolders, activities, isLoadingActivities, errorActivities } = useNftData(collectionAddress);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(inputValue.trim()) {
      setCollectionAddress(inputValue.trim());
    }
  };

  const renderContent = () => {
    if (!collectionAddress) {
      return <div className="text-center text-muted-foreground py-10">Please enter a collection address to see insights.</div>;
    }

    if (errorHolders || errorActivities) {
      return <ErrorDisplay message={errorHolders?.message || errorActivities?.message || "Could not fetch NFT data."} />;
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card text-card-foreground p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-4">Top 100 Holders</h3>
          {isLoadingHolders ? <><SkeletonLoader /><SkeletonLoader /><SkeletonLoader/></> : (
            <div className="overflow-y-auto max-h-96">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 sticky top-0">
                  <tr>
                    <th scope="col" className="px-6 py-3">Holder</th>
                    <th scope="col" className="px-6 py-3">Quantity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {holders?.data?.map(holder => (
                    <tr key={holder.owner} className="hover:bg-muted/50">
                      <td className="px-6 py-4 font-medium whitespace-nowrap truncate" title={holder.owner}>{holder.owner}</td>
                      <td className="px-6 py-4">{holder.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
               {holders?.data?.length === 0 && <p className="text-muted-foreground text-center py-4">No holders found.</p>}
            </div>
          )}
        </div>

        <div className="bg-card text-card-foreground p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-4">Recent Activities</h3>
          {isLoadingActivities ? <><SkeletonLoader /><SkeletonLoader /><SkeletonLoader/></> : (
            <ul className="space-y-3 max-h-96 overflow-y-auto">
              {activities?.data?.map((activity, index) => (
                <li key={`${activity.txHash}-${index}`} className="text-sm border-b border-border pb-2 last:border-b-0">
                  <div className="flex justify-between">
                    <span className="font-semibold">{activity.activityType}</span>
                     <span className="text-muted-foreground">{new Date(activity.blockTime).toLocaleString()}</span>
                  </div>
                  <p className="truncate">From: <span className="font-mono text-xs">{activity.from}</span></p>
                  <p className="truncate">To: <span className="font-mono text-xs">{activity.to}</span></p>
                  <p className="truncate">Hash: <a href={`https://monad-testnet.blockvision.org/tx/${activity.txHash}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{activity.txHash}</a></p>
                </li>
              ))}
              {activities?.data?.length === 0 && <p className="text-muted-foreground text-center py-4">No activities found.</p>}
            </ul>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter NFT Collection Address (e.g., 0x...)"
          className="flex-grow bg-input text-foreground px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-2 px-4 rounded-md transition-colors"
        >
          Search
        </button>
      </form>

      {renderContent()}
    </div>
  );
}
