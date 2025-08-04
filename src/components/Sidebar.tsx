import Link from 'next/link';
import ThemeSwitcher from './ThemeSwitcher';

const navigation = [
  { name: 'Wallet DNA', href: '/dashboard' },
  { name: 'NFT Insights', href: '/dashboard/nft-insights' },
  { name: 'Gas Analyzer', href: '/dashboard/gas-analyzer' },
  { name: 'Whale Watch', href: '/dashboard/whale-watch' },
  { name: 'Activity Feed', href: '/dashboard/activity-feed' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 bg-gray-800 dark:bg-gray-900 p-6 flex flex-col">
      <div className="flex items-center justify-center h-16 mb-8">
        <h2 className="text-2xl font-semibold text-white">Monad Dash</h2>
      </div>
      <nav className="space-y-2 flex-grow">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center px-4 py-2 text-gray-400 rounded-md hover:bg-gray-700 dark:hover:bg-gray-800 hover:text-white"
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
        <ThemeSwitcher />
      </div>
    </aside>
  );
}
