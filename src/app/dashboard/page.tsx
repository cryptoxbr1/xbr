export default function DashboardPage() {
  return (
    <div className="text-center flex flex-col items-center justify-center h-full">
      <div className="bg-gray-800 p-10 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to the Monad Onchain Dashboard</h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          Use the search bar above to look up any wallet address and get instant insights into its assets and activities.
          Or, navigate to a specific module using the sidebar to explore top token holders, NFT collections, and more.
        </p>
      </div>
    </div>
  );
}
