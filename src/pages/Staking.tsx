import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useWalletStore } from '../store/useWalletStore';
import { TOKENS, runMockTransaction } from '../lib/web3';
import { toast } from 'sonner';

export default function Staking() {
  const { address } = useWalletStore();
  const [stakeAmount, setStakeAmount] = useState('');
  const [isStaking, setIsStaking] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);

  const handleStake = async () => {
    if (!address || !stakeAmount) return;
    setIsStaking(true);
    try {
      await runMockTransaction('Stake');
      toast.success('Staked LION successfully');
      setStakeAmount('');
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setIsStaking(false);
    }
  };

  const handleClaim = async () => {
    if (!address) return;
    setIsClaiming(true);
    try {
      await runMockTransaction('Claim');
      toast.success('Rewards claimed successfully');
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setIsClaiming(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl py-12">
      <h2 className="mb-2 text-center text-3xl font-bold text-white">Staking</h2>
      <p className="mb-8 text-center text-slate-400">Stake LION to earn protocol fees and rewards.</p>

      <div className="mb-8 grid gap-4 grid-cols-1 sm:grid-cols-3">
        <Card className="p-4 text-center">
          <div className="text-sm text-slate-400">Total Staked</div>
          <div className="mt-1 text-2xl font-bold text-white">2.5M LION</div>
        </Card>
        <Card className="p-4 text-center bg-blue-900/20 border-blue-500/20">
          <div className="text-sm text-blue-400">Current APY</div>
          <div className="mt-1 text-2xl font-bold text-blue-400">34.2%</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-sm text-slate-400">Reward Rate</div>
          <div className="mt-1 text-2xl font-bold text-white">4.2 LION/day</div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">Stake LION</h3>
          <div className="mb-4 rounded-xl bg-slate-800/50 p-3">
            <div className="flex justify-between text-sm text-slate-400">
              <span>Balance</span>
              <span>0.00 LION</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder="0.0"
                className="w-full bg-transparent text-2xl font-semibold text-white outline-none"
              />
              <span className="font-medium text-slate-300">LION</span>
            </div>
          </div>
          <Button className="w-full" size="lg" onClick={handleStake} isLoading={isStaking} disabled={!stakeAmount}>
            Stake
          </Button>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">Your Stake</h3>
          <div className="mb-6 space-y-4">
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">Staked Amount</span>
              <span className="font-semibold text-white">0.00 LION</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">Pending Rewards</span>
              <span className="font-semibold text-green-400">0.00 LION</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Button className="flex-1" variant="outline" onClick={handleClaim} isLoading={isClaiming}>
              Claim Rewards
            </Button>
            <Button className="flex-1" variant="secondary" onClick={() => toast.error('No stake to remove')}>
              Unstake
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
