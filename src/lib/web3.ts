import { BrowserProvider, parseUnits, Contract } from 'ethers';
import { toast } from 'sonner';

export const ARC_TESTNET = {
  chainId: '0xD7', // 215 in hex
  chainName: 'Arc Testnet',
  nativeCurrency: {
    name: 'Arc Token',
    symbol: 'ARC',
    decimals: 18,
  },
  rpcUrls: ['https://rpc.arc-testnet.com'], // Placeholder
  blockExplorerUrls: ['https://explorer.arc-testnet.com'], // Placeholder
};

export const TOKENS = [
  { symbol: 'ARC', name: 'Arc', address: 'native', decimals: 18, logoUrl: 'https://cryptologos.cc/logos/avalanche-avax-logo.png' },
  { symbol: 'LION', name: 'Lion Token', address: '0x1234567890123456789012345678901234567890', decimals: 18, logoUrl: 'https://cryptologos.cc/logos/pancakeswap-cake-logo.png' },
  { symbol: 'USDC', name: 'USD Coin', address: '0x2345678901234567890123456789012345678901', decimals: 6, logoUrl: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
];

// Standard ERC20 ABI mapping for simple transactions
export const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function transfer(address to, uint amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)"
];

// Mock Router ABI
export const ROUTER_ABI = [
  "function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline) external payable returns (uint[] memory amounts)",
  "function swapExactTokensForETH(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)",
  "function swapExactTokensForTokens(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)",
  "function addLiquidity(address tokenA, address tokenB, uint amountADesired, uint amountBDesired, uint amountAMin, uint amountBMin, address to, uint deadline) external returns (uint amountA, uint amountB, uint liquidity)",
  "function removeLiquidity(address tokenA, address tokenB, uint liquidity, uint amountAMin, uint amountBMin, address to, uint deadline) external returns (uint amountA, uint amountB)"
];

export const CONTRACTS = {
  ROUTER: '0x0000000000000000000000000000000000000000', // Mock
  STAKING: '0x0000000000000000000000000000000000000001', // Mock
  FAUCET: '0x0000000000000000000000000000000000000002', // Mock
};

export const switchNetwork = async () => {
  if (!window.ethereum) throw new Error("No crypto wallet found");
  
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: ARC_TESTNET.chainId }],
    });
  } catch (switchError: any) {
    if (switchError.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [ARC_TESTNET],
        });
      } catch (addError) {
        throw addError;
      }
    } else {
      throw switchError;
    }
  }
};

export const getTokenContract = (address: string, providerOrSigner: any) => {
  return new Contract(address, ERC20_ABI, providerOrSigner);
};

export const runMockTransaction = async (name: string, delayMs = 3000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 90% success rate
      if (Math.random() > 0.1) {
        resolve({ hash: `0x${Math.random().toString(16).slice(2, 66).padEnd(64, '0')}` });
      } else {
        reject(new Error(`${name} transaction failed on-chain simulation.`));
      }
    }, delayMs);
  });
};
