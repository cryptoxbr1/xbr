import Sidebar from '@/components/Sidebar';
import WalletSearch from '@/components/WalletSearch';
import React from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="p-4 sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10 border-b border-gray-800">
          <WalletSearch />
        </header>
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
