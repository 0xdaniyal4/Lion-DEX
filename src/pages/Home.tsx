import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Activity, BarChart3, TrendingUp } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Total Value Locked', value: '$24.5M', icon: BarChart3 },
    { label: '24h Volume', value: '$142.1M', icon: Activity },
    { label: 'Total Trades', value: '1.2M+', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-12 lg:py-24">
      {/* Hero Section */}
      <div className="relative w-full max-w-4xl text-center">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#1d4ed8] to-[#0A0F1C] opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>

        <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-[2rem] bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_0_80px_rgba(37,99,235,0.4)]">
          <span className="text-7xl font-black text-white selection:bg-transparent">L</span>
        </div>

        <h1 className="bg-gradient-to-br from-white to-slate-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
          The King of DeFi
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-400 sm:text-xl">
          Experience lightning-fast swaps, deep liquidity, and sovereign yield aggregation
          on the Arc Testnet.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link to="/swap">
            <Button size="lg" className="w-full sm:w-auto">Launch Swap</Button>
          </Link>
          <Link to="/pools">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">Explore Pools</Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mt-24 grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="flex flex-col items-center justify-center p-8 text-center bg-slate-900/40">
              <div className="mb-4 rounded-full bg-blue-500/10 p-3 text-blue-500">
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">{stat.value}</h3>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
