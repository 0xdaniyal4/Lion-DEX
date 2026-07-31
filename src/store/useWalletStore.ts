import { create } from 'zustand';
import { BrowserProvider, formatEther } from 'ethers';
import { ARC_TESTNET, switchNetwork } from '../lib/web3';
import { toast } from 'sonner';

interface WalletState {
  address: string | null;
  chainId: string | null;
  balance: string;
  isConnecting: boolean;
  provider: BrowserProvider | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  checkAndSwitchNetwork: () => Promise<boolean>;
  updateBalance: () => Promise<void>;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  address: null,
  chainId: null,
  balance: '0',
  isConnecting: false,
  provider: null,

  connectWallet: async () => {
    if (!window.ethereum) {
      toast.error("MetaMask or Web3 wallet not found. Please install an extension.");
      return;
    }

    set({ isConnecting: true });
    try {
      const browserProvider = new BrowserProvider(window.ethereum);
      
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];
      
      const network = await browserProvider.getNetwork();
      const chainIdHex = `0x${network.chainId.toString(16)}`;

      set({ address, chainId: chainIdHex, provider: browserProvider });

      await get().updateBalance();

      // Listeners
      window.ethereum.on('accountsChanged', (newAccounts: string[]) => {
        if (newAccounts.length > 0) {
          set({ address: newAccounts[0] });
          get().updateBalance();
        } else {
          get().disconnectWallet();
        }
      });

      window.ethereum.on('chainChanged', (newChainId: string) => {
        set({ chainId: newChainId });
        get().updateBalance();
      });

    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to connect wallet");
    } finally {
      set({ isConnecting: false });
    }
  },

  disconnectWallet: () => {
    set({ address: null, balance: '0', provider: null });
  },

  checkAndSwitchNetwork: async () => {
    const { chainId } = get();
    if (chainId !== ARC_TESTNET.chainId.toLowerCase() && chainId !== ARC_TESTNET.chainId) {
      try {
        await switchNetwork();
        return true;
      } catch (error) {
        toast.error("Failed to switch to Arc Testnet. Please try again.");
        return false;
      }
    }
    return true;
  },

  updateBalance: async () => {
    const { address, provider } = get();
    if (address && provider) {
      try {
        const balance = await provider.getBalance(address);
        set({ balance: formatEther(balance) });
      } catch (error) {
        console.error("Failed to fetch balance", error);
      }
    }
  }
}));
