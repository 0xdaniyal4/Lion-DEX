import { Card } from '../components/ui/Card';

export default function Docs() {
  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="mb-8 text-4xl font-bold text-white">Documentation</h1>

      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="mb-4 text-xl font-bold text-white">What is Lion DEX?</h2>
          <p className="text-slate-400">
            Lion DEX is the premier decentralized exchange (DEX) built on the Arc Testnet. 
            It allows you to securely swap tokens, provide liquidity, and earn protocol fees 
            through a mathematically sound automated market maker (AMM) model.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Getting Started</h2>
          <ol className="list-inside list-decimal space-y-2 text-slate-400">
            <li>Connect your Web3 Wallet (e.g. MetaMask).</li>
            <li>Switch to the Arc Testnet. The app will prompt you or you can click "Wrong Network".</li>
            <li>Head over to the <a href="/faucet" className="text-blue-400 hover:underline">Faucet</a> to get some testnet tokens.</li>
            <li>Go to <a href="/swap" className="text-blue-400 hover:underline">Swap</a> to start trading!</li>
          </ol>
        </Card>

        <Card className="p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Smart Contracts Details</h2>
          <p className="mb-2 text-slate-400">
            This application is currently running in test mode on Arc Testnet.
          </p>
          <ul className="list-inside list-disc space-y-1 text-sm text-slate-400">
            <li>Router: 0x... (Mocked for testing)</li>
            <li>Factory: 0x... (Mocked for testing)</li>
            <li>LION Token: 0x... (Mocked for testing)</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
