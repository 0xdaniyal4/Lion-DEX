import { Link, useLocation } from 'react-router-dom';
import { useWalletStore } from '../store/useWalletStore';
import { Button } from './ui/Button';
import { formatAddress, formatBalance } from '../lib/utils';
import { ARC_TESTNET } from '../lib/web3';
import { Wallet, Activity, Droplets, LayoutDashboard, Send, BookOpen, AlertCircle } from 'lucide-react';

export function Navbar() {
  const { address, balance, chainId, connectWallet, isConnecting, checkAndSwitchNetwork } = useWalletStore();
  const location = useLocation();

  const isWrongNetwork = chainId && chainId !== ARC_TESTNET.chainId.toLowerCase() && chainId !== ARC_TESTNET.chainId;

  const links = [
    { name: 'Swap', path: '/swap', icon: Activity },
    { name: 'Liquidity', path: '/liquidity', icon: Droplets },
    { name: 'Pools', path: '/pools', icon: LayoutDashboard },
    { name: 'Portfolio', path: '/portfolio', icon: Wallet },
    { name: 'Stake', path: '/staking', icon: Activity },
    { name: 'Faucet', path: '/faucet', icon: Send },
    { name: 'Docs', path: '/docs', icon: BookOpen },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800/60 bg-[#0A0F1C]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <span className="text-xl font-bold tracking-tighter text-white">L</span>
            </div>
            <span className="hidden text-xl font-bold tracking-tight text-white lg:block">
              Lion DEX
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isWrongNetwork ? (
            <Button variant="danger" size="sm" onClick={checkAndSwitchNetwork} className="gap-2">
              <AlertCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Wrong Network</span>
            </Button>
          ) : address ? (
            <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 p-1 pl-3">
              <span className="mr-3 hidden text-sm font-medium text-slate-300 sm:block">
                {formatBalance(balance)} ARC
              </span>
              <div className="flex h-8 items-center rounded-lg bg-slate-800 px-3 text-sm font-medium text-slate-200 shadow-sm">
                {formatAddress(address)}
              </div>
            </div>
          ) : (
            <Button onClick={connectWallet} isLoading={isConnecting}>
              Connect Wallet
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
