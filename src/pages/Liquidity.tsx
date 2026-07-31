import { useState, ChangeEvent } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useWalletStore } from '../store/useWalletStore';
import { TOKENS, runMockTransaction } from '../lib/web3';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function Liquidity() {
  const { address } = useWalletStore();
  const [activeTab, setActiveTab] = useState<'add' | 'positions'>('add');
  const [tokenA] = useState(TOKENS[0]);
  const [tokenB] = useState(TOKENS[1]);
  const [amountA, setAmountA] = useState('');
  const [amountB, setAmountB] = useState('');
  const [isApproving, setIsApproving] = useState(false);
  const [isSupplying, setIsSupplying] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  const handleAmountAChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAmountA(val);
    setAmountB(val ? (Number(val) * 1.85).toFixed(6) : '');
  };

  const handleApprove = async () => {
    if (!address) return;
    setIsApproving(true);
    try {
      await runMockTransaction('Approve');
      toast.success('Tokens approved successfully');
      setIsApproved(true);
    } catch (e: any) {
      toast.error('Approval failed: ' + e.message);
    } finally {
      setIsApproving(false);
    }
  };

  const handleSupply = async () => {
    if (!address) return;
    setIsSupplying(true);
    try {
      await runMockTransaction('Add Liquidity');
      toast.success('Liquidity added successfully');
      setAmountA('');
      setAmountB('');
      setIsApproved(false);
    } catch (e: any) {
      toast.error('Supply failed: ' + e.message);
    } finally {
      setIsSupplying(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl py-12">
      <div className="mb-6 flex gap-4 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('add')}
          className={`text-lg font-semibold ${activeTab === 'add' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
        >
          Add Liquidity
        </button>
        <button
          onClick={() => setActiveTab('positions')}
          className={`text-lg font-semibold ${activeTab === 'positions' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
        >
          Your Positions
        </button>
      </div>

      {activeTab === 'add' ? (
        <Card className="p-4 border-slate-800 bg-slate-900/80">
          <div className="space-y-2">
            <div className="rounded-2xl bg-slate-800/50 p-4">
              <div className="mb-2 text-sm text-slate-400">Input</div>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={amountA}
                  onChange={handleAmountAChange}
                  placeholder="0.0"
                  className="w-full bg-transparent text-3xl font-semibold text-white outline-none"
                />
                <div className="flex items-center gap-2 rounded-xl bg-slate-700 p-2 pr-4 text-white">
                  <img src={tokenA.logoUrl} alt="" className="h-6 w-6 rounded-full" />
                  <span className="font-medium">{tokenA.symbol}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center py-2">
              <Plus className="h-6 w-6 text-slate-500" />
            </div>

            <div className="rounded-2xl bg-slate-800/50 p-4">
              <div className="mb-2 text-sm text-slate-400">Input</div>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={amountB}
                  readOnly
                  placeholder="0.0"
                  className="w-full bg-transparent text-3xl font-semibold text-slate-400 outline-none"
                />
                <div className="flex items-center gap-2 rounded-xl bg-slate-700 p-2 pr-4 text-white">
                  <img src={tokenB.logoUrl} alt="" className="h-6 w-6 rounded-full" />
                  <span className="font-medium">{tokenB.symbol}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              {!isApproved ? (
                <Button className="flex-1" size="lg" onClick={handleApprove} isLoading={isApproving} disabled={!amountA}>
                  Approve {tokenB.symbol}
                </Button>
              ) : (
                <Button className="flex-1" size="lg" onClick={handleSupply} isLoading={isSupplying}>
                  Supply
                </Button>
              )}
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {!address ? (
            <Card className="p-8 text-center text-slate-400">
              Please connect your wallet to view your liquidity positions.
            </Card>
          ) : (
            <Card className="p-6 text-center text-slate-400 bg-slate-900/50 border-slate-800">
              No liquidity positions found. <br/>
              <button className="mt-4 text-blue-500 hover:underline" onClick={() => setActiveTab('add')}>
                Add Liquidity to earn trading fees
              </button>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
