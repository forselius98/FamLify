"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
export default function WalletConnect() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <button
        disabled
        className="rounded-xl bg-[#8B7DBE] px-5 py-3 text-sm font-medium text-white"
      >
        Loading wallet...
      </button>
    );
  }

  if (isConnected) {
    return (
      <div className="rounded-xl bg-white border border-[#EAE7EF] p-4">
        <p className="text-sm text-[#667085]">Connected wallet</p>

        <p className="font-medium text-[#344054] break-all">{address}</p>

        <p className="text-xs text-[#667085] mt-1">Network: {chain?.name}</p>

        <button
          onClick={() => disconnect()}
          className="mt-3 rounded-xl bg-[#F8F7F4] px-4 py-2 text-sm"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      disabled={isPending}
      className="rounded-xl bg-[#8B7DBE] px-5 py-3 text-sm font-medium text-white hover:bg-[#7869AA]"
    >
      {isPending ? "Connecting..." : "Connect MetaMask"}
    </button>
  );
}
