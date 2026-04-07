import { Button } from "./components/ui/button";
import { APITester } from "./APITester";
import "./index.css";
import logo from "./logo.svg";
import reactLogo from "./react.svg";
import React, { useEffect, useMemo, useState } from "react";
import {
  ConnectionProvider,
  WalletProvider,
  useWallet,
  useConnection,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { UnsafeBurnerWalletAdapter } from "@solana/wallet-adapter-wallets";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl, Connection } from "@solana/web3.js";

// Default styles that can be overridden by your app
import "@solana/wallet-adapter-react-ui/styles.css";
export function App() {
  const endpoint =
    "https://devnet.helius-rpc.com/?api-key=811f6212-34e9-4d96-9909-2d6f9129cf6b";
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div>
            <Topbar />
            <Portfolio />
          </div>
          {/* Your app's components go here, nested within the context providers. */}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

function Portfolio() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<null | number>(null);

  useEffect(() => {
    if (publicKey) {
      connection.getBalance(publicKey).then((balance) => setBalance(balance));
    }
  }, [publicKey]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        padding: "8px 16px 0 16px",
      }}
    >
      {publicKey && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "8px",
          }}
        >
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: "#1e1e2e",
              border: "1px solid #3f3f5a",
              borderRadius: "10px",
              fontFamily: "monospace",
              fontSize: "13px",
              color: "#a0a0c0",
              letterSpacing: "0.5px",
              wordBreak: "break-all",
            }}
          >
            🔑 {publicKey.toString()}
          </div>

          {balance !== null && (
            <div
              style={{
                padding: "8px 16px",
                backgroundColor: "#1e1e2e",
                border: "1px solid #3f3f5a",
                borderRadius: "10px",
                fontFamily: "monospace",
                fontSize: "13px",
                color: "#7ee787",
                letterSpacing: "0.5px",
              }}
            >
              ◎ {(balance / 1e9).toFixed(4)} SOL
            </div>
          )}
        </div>
      )}
    </div>
  );
}
function Topbar() {
  const { publicKey } = useWallet();

  return (
    <div style={{}}>
      {!publicKey && <WalletMultiButton />}
      {publicKey && <WalletDisconnectButton />}
    </div>
  );
}

export default { App, Topbar, Portfolio };
