import WalletOverview from '@/components/WalletOverview';

export default function WalletPage({ params }: { params: { address: string } }) {
  // The WalletOverview component is now designed to be a self-contained page display.
  // It has its own titles and structure.
  return <WalletOverview address={params.address} />;
}
