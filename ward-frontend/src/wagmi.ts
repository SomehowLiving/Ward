import { connectorsForWallets, getDefaultConfig } from '@rainbow-me/rainbowkit';
import { injectedWallet } from '@rainbow-me/rainbowkit/wallets';
import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

// WalletConnect (phone wallets, QR codes) needs a project id. Without one the
// site still loads and browser wallets like MetaMask still connect.
export const config = projectId
  ? getDefaultConfig({ appName: 'Ward', projectId, chains: [sepolia] })
  : createConfig({
      chains: [sepolia],
      connectors: connectorsForWallets([{ groupName: 'Wallets', wallets: [injectedWallet] }], {
        appName: 'Ward',
        projectId: 'none',
      }),
      transports: { [sepolia.id]: http() },
    });
