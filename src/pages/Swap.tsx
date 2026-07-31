import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowDown, Settings, ChevronDown, Check } from 'lucide-react';
import { useWalletStore } from '../store/useWalletStore';
import { TOKENS, runMockTransaction, ARC_TESTNET } from '../lib/web3';
import { parseEther } from 'ethers';
import { toast } from 'sonner';

export default function Swap() {
  const { address, balance } = useWalletStore();
  
  const [tokenIn, setTokenIn] = useState(TOKENS[0]);
  const [tokenOut, setTokenOut] = useState(TOKENS[1]);
  const [amountIn, setAmountIn] = useState('');
  const [amountOut, setAmountOut] = useState('');
  
  const [slippage, setSlippage] = useState('0.5');
  const [showSettings, setShowSettings] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  // Simulated quote calculation
  useEffect(() => {
    if (!amountIn || isNaN(Number(amountIn))) {
      setAmountOut('');
      return;
    }
    const val = Number(amountIn) * 1.85; // mock rate
    setAmountOut(val.toFixed(6));
  }, [amountIn]);

  const handleSwapTokens = () => {
    const temp = tokenIn;
    setTokenIn(tokenOut);
    setTokenOut(temp);
    setAmountIn(amountOut);
  };

  const handleMax = () => {
    if (tokenIn.symbol === 'ARC') {
      const maxPossible = Number(balance) - 0.01; // leave 0.01 for gas
      setAmountIn(maxPossible > 0 ? maxPossible.toFixed(6) : '0');
    } else {
      setAmountIn('1000'); // mock balance for other tokens
    }
  };

  const executeSwap = async () => {
    if (!address) {
      toast.error("Please connect your wallet first");
      return;
    }
    if (!amountIn || Number(amountIn) <= 0) return;

    setIsSwapping(true);
    const toastId = toast.loading('Swap transaction pending...');
    
    try {
      const tx: any = await runMockTransaction('Swap', 3000);
      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-semibold">Swap Successful</span>
          <a
            href={`${ARC_TESTNET.blockExplorerUrls[0]}/tx/${tx.hash}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:text-blue-300 underline text-xs"
          >
            View on Explorer
          </a>
        </div>,
        { id: toastId }
      );
      setAmountIn('');
    } catch (error: any) {
      toast.error(`Swap failed: ${error.message}`, { id: toastId });
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="mb-4 flex items-center justify-between px-2">
        <h2 className="text-xl font-bold tracking-tight text-white">Swap</h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>

      <Card className="p-2 border-slate-800 bg-slate-900/80">
        {showSettings && (
          <div className="mb-4 rounded-2xl bg-slate-800 p-4">
            <h3 className="mb-3 text-sm font-medium text-slate-300">Slippage Tolerance</h3>
            <div className="flex gap-2">
              {['0.1', '0.5', '1.0'].map((val) => (
                <button
                  key={val}
                  onClick={() => setSlippage(val)}
                  className={`flex h-9 flex-1 items-center justify-center rounded-xl text-sm font-medium transition-colors ${
                    slippage === val
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <div className="space-y-1">
          {/* Token In */}
          <div className="rounded-2xl bg-slate-800/50 p-4 transition-colors hover:bg-slate-800/80">
            <div className="mb-2 flex justify-between text-sm text-slate-400">
              <span>You pay</span>
              <span>Balance: {tokenIn.symbol === 'ARC' && address ? Number(balance).toFixed(4) : '1,000.00'}</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={amountIn}
                onChange={(e) => setAmountIn(e.target.value)}
                placeholder="0"
                className="w-full bg-transparent text-4xl font-semibold text-white outline-none placeholder:text-slate-600"
              />
              <button className="flex min-w-[120px] items-center justify-between gap-2 rounded-xl bg-slate-700 p-2 font-medium hover:bg-slate-600">
                <div className="flex items-center gap-2">
                  <img src={tokenIn.logoUrl} alt="" className="h-6 w-6 rounded-full" />
                  <span>{tokenIn.symbol}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <div className="mt-2 flex w-full justify-end">
              <button
                onClick={handleMax}
                className="rounded text-xs font-semibold uppercase text-blue-500 hover:text-blue-400"
              >
                Max
              </button>
            </div>
          </div>

          {/* Swap Divider */}
          <div className="relative flex items-center justify-center py-2 h-0">
            <button
              onClick={handleSwapTokens}
              className="absolute z-10 flex h-10 w-10 items-center justify-center rounded-xl border-[4px] border-slate-900 bg-slate-800 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
          </div>

          {/* Token Out */}
          <div className="rounded-2xl bg-slate-800/50 p-4 transition-colors hover:bg-slate-800/80">
            <div className="mb-2 flex justify-between text-sm text-slate-400">
              <span>You receive</span>
              <span>Balance: {tokenOut.symbol === 'ARC' && address ? Number(balance).toFixed(4) : '0.00'}</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="text"
                value={amountOut}
                readOnly
                placeholder="0"
                className="w-full bg-transparent text-4xl font-semibold text-white outline-none placeholder:text-slate-600"
              />
              <button className="flex min-w-[120px] items-center justify-between gap-2 rounded-xl bg-slate-700 p-2 font-medium hover:bg-slate-600">
                <div className="flex items-center gap-2">
                  <img src={tokenOut.logoUrl} alt="" className="h-6 w-6 rounded-full" />
                  <span>{tokenOut.symbol}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Box */}
        {amountIn && (
          <div className="mt-4 rounded-xl px-4 py-3 text-sm text-slate-400 space-y-2 font-medium">
            <div className="flex justify-between">
              <span>Exchange Rate</span>
              <span className="text-slate-200">1 {tokenIn.symbol} = 1.85 {tokenOut.symbol}</span>
            </div>
            <div className="flex justify-between">
              <span>Price Impact</span>
              <span className="text-green-400">&lt; 0.01%</span>
            </div>
            <div className="flex justify-between">
              <span>Network Fee</span>
              <span className="text-slate-200">~$0.24</span>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-2">
          {!address ? (
            <Button size="lg" className="w-full" onClick={() => toast.error('Check wallet connection')}>
              Connect Wallet
            </Button>
          ) : (
            <Button size="lg" className="w-full text-lg" onClick={executeSwap} isLoading={isSwapping} disabled={!amountIn || Number(amountIn) <= 0}>
              {amountIn ? 'Swap' : 'Enter an amount'}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
