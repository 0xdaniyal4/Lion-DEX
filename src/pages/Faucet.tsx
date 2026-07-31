import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useWalletStore } from '../store/useWalletStore';
import { runMockTransaction } from '../lib/web3';
import { toast } from 'sonner';

export default function Faucet() {
  const { address } = useWalletStore();
  const [isClaiming, setIsClaiming] = useState(false);
  const [lastClaimed, setLastClaimed] = useState<Date | null>(null);

  const handleClaim = async () => {
    if (!address) {
      toast.error('Connect wallet first');
      return;
    }
    
    if (lastClaimed && new Date().getTime() - lastClaimed.getTime() < 24 * 60 * 60 * 1000) {
      toast.error('You can only claim once every 24 hours.');
      return;
    }

    setIsClaiming(true);
    try {
      await runMockTransaction('Faucet Claim');
      toast.success('Successfully claimed testnet tokens!');
      setLastClaimed(new Date());
    } catch (e: any) {
      toast.error('Claim failed: ' + e.message);
    } finally {
      setIsClaiming(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg py-12">
      <Card className="p-8 text-center">
        <h2 className="mb-4 text-3xl font-bold text-white">Arc Testnet Faucet</h2>
        <p className="mb-8 text-slate-400">
          Claim testnet ARC and LION tokens to test the exchange. You can claim once every 24 hours.
        </p>

        <div className="mb-8 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-800/50 p-4">
            <div className="text-2xl font-bold text-white">100</div>
            <div className="text-sm text-slate-400">ARC</div>
          </div>
          <div className="rounded-xl bg-slate-800/50 p-4">
            <div className="text-2xl font-bold text-white">500</div>
            <div className="text-sm text-slate-400">LION</div>
          </div>
        </div>

        <Button size="lg" className="w-full" onClick={handleClaim} isLoading={isClaiming}>
          {lastClaimed ? 'Claim Again Tomorrow' : 'Claim Tokens'}
        </Button>
      </Card>
    </div>
  );
}
