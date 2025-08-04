"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WalletSearch() {
  const [inputValue, setInputValue] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      router.push(`/dashboard/wallet/${inputValue.trim()}`);
      setInputValue(''); // Clear input after search
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 w-full">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search any wallet address..."
        className="flex-grow bg-gray-800 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
        Search
      </button>
    </form>
  );
}
