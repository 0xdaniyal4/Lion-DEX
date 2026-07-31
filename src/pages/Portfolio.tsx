import { useWalletStore } from '../store/useWalletStore';
import { Card } from '../components/ui/Card';
import { TOKENS, ARC_TESTNET } from '../lib/web3';
import { formatAddress } from '../lib/utils';
import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const { address, balance } = useWalletStore();

  const mockHistory = Array.from({ length: 5 }).map((_, i) => ({
    type: i % 2 === 0 ? 'Swap ARC for LION' : 'Approve LION',
    hash: `0x${Math.random().toString(16).slice(2, 42)}`,
    status: 'Success',
    time: `${i * 2 + 1} hours ago`
  }));

  if (!address) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <h2 className="text-xl text-slate-400">Please connect your wallet to view portfolio</h2>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl py-12">
      <h1 className="mb-8 text-3xl font-bold text-white">Portfolio</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-300">Wallet Balances</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={TOKENS[0].logoUrl} alt="" className="h-8 w-8 rounded-full" />
                <span className="font-medium text-white">{TOKENS[0].symbol}</span>
              </div>
              <span className="text-lg font-medium text-white">{Number(balance).toFixed(4)}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={TOKENS[1].logoUrl} alt="" className="h-8 w-8 rounded-full" />
                <span className="font-medium text-white">{TOKENS[1].symbol}</span>
              </div>
              <span className="text-lg font-medium text-white">0.0000</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-300">LP Positions</h3>
          <p className="text-sm text-slate-400">No active positions found.</p>
        </Card>
      </div>

      <h3 className="mb-4 mt-12 text-xl font-bold text-white">Recent Transactions</h3>
      <Card className="overflow-hidden">
        <div className="divide-y divide-slate-800">
          {mockHistory.map((tx, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-800/30">
              <div className="flex flex-col gap-1">
                <span className="font-medium text-white">{tx.type}</span>
                <span className="text-sm text-slate-400">{tx.time}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-400">
                  {tx.status}
                </span>
                <a
                  href={`#`}
                  className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                >
                  {formatAddress(tx.hash)}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
