import { Card } from '../components/ui/Card';
import { TOKENS } from '../lib/web3';

export default function Pools() {
  const pools = [
    { pair: 'ARC/LION', tvl: '$12.4M', volume: '$5.2M', apr: '124.5%', tokens: [TOKENS[0], TOKENS[1]] },
    { pair: 'ARC/USDC', tvl: '$8.1M', volume: '$45.1M', apr: '18.2%', tokens: [TOKENS[0], TOKENS[2]] },
    { pair: 'LION/USDC', tvl: '$4.0M', volume: '$1.2M', apr: '45.1%', tokens: [TOKENS[1], TOKENS[2]] },
  ];

  return (
    <div className="mx-auto max-w-5xl py-8">
      <h2 className="mb-8 text-3xl font-bold text-white">Top Pools</h2>

      <Card className="overflow-hidden border-slate-800 bg-slate-900/50">
        <div className="grid grid-cols-4 gap-4 border-b border-slate-800 bg-slate-900 px-6 py-4 text-sm font-medium text-slate-400">
          <div>Pool</div>
          <div>TVL</div>
          <div>Volume (24h)</div>
          <div>APR</div>
        </div>
        
        <div className="divide-y divide-slate-800">
          {pools.map((pool, i) => (
            <div key={i} className="grid grid-cols-4 items-center gap-4 px-6 py-5 transition-colors hover:bg-slate-800/30">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={pool.tokens[0].logoUrl} alt="" className="h-8 w-8 rounded-full border-2 border-slate-900" />
                  <img src={pool.tokens[1].logoUrl} alt="" className="h-8 w-8 rounded-full border-2 border-slate-900" />
                </div>
                <span className="font-semibold text-white">{pool.pair}</span>
              </div>
              <div className="text-slate-300">{pool.tvl}</div>
              <div className="text-slate-300">{pool.volume}</div>
              <div className="text-green-400 font-medium">{pool.apr}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
