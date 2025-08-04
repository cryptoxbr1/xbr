"use client";

import { useState, useEffect } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';

export default function ActivityFeed() {
    const { messages, connectionStatus, sendMessage } = useWebSocket();
    const [address, setAddress] = useState('');
    const [subscribedAddress, setSubscribedAddress] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (address && address !== subscribedAddress) {
            // Unsubscribe from the previous address if there was one
            if (subscribedAddress) {
                 const unsubscribeMsg = {
                    jsonrpc: "2.0",
                    id: 2, // different id
                    method: "unsubscribe",
                    params: ["newTxs", { address: subscribedAddress }]
                };
                sendMessage(unsubscribeMsg);
            }

            // Subscribe to the new address
            const subscriptionMsg = {
                jsonrpc: "2.0",
                id: 1,
                method: "subscribe",
                params: ["newTxs", { address: address }]
            };
            sendMessage(subscriptionMsg);
            setSubscribedAddress(address);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
                 <div className="flex-grow">
                    <h2 className="text-xl font-semibold">Live Activity Feed</h2>
                    <p className="text-sm text-gray-400">Status:
                        <span className={`ml-2 font-bold ${
                            connectionStatus === 'Open' ? 'text-green-400' : 'text-red-400'
                        }`}>
                            {connectionStatus}
                        </span>
                    </p>
                 </div>
                 {subscribedAddress && <p className="text-sm text-gray-300">Subscribed to: <span className="font-mono">{subscribedAddress}</span></p>}
            </div>

            <form onSubmit={handleSubscribe} className="flex gap-2">
                 <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter wallet address to subscribe"
                    className="flex-grow bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                    {subscribedAddress === address ? 'Resubscribe' : 'Subscribe'}
                </button>
            </form>

            <div className="bg-gray-800 p-4 rounded-lg h-[60vh] overflow-y-auto">
                <ul className="space-y-4">
                    {messages.map((msg, index) => (
                        <li key={index} className="text-xs border-b border-gray-700 pb-3 last:border-0">
                            <pre className="whitespace-pre-wrap bg-gray-900 p-3 rounded-md">{JSON.stringify(msg, null, 2)}</pre>
                        </li>
                    ))}
                    {messages.length === 0 && <p className="text-center text-gray-500 py-10">No messages received yet. Subscribe to an address to start the feed.</p>}
                </ul>
            </div>
        </div>
    );
}
