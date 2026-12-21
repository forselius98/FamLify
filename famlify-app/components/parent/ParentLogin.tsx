"use client";

import { useRouter } from "next/navigation";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useReadContract } from "wagmi";
import { keccak256, stringToHex } from "viem";
import { FAMILY_POINTS_ADDRESS, FAMILY_POINTS_ABI } from "@/lib/familyPoints";

export default function ParentLogin() {
  const router = useRouter();
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const parentRole = keccak256(stringToHex("PARENT_ROLE"));

  const { data: isAuthorizedParent, isLoading: isCheckingRole } =
    useReadContract({
      address: FAMILY_POINTS_ADDRESS,
      abi: FAMILY_POINTS_ABI,
      functionName: "hasRole",
      args: address ? [parentRole, address] : undefined,
      query: {
        enabled: Boolean(address) && chain?.id === 11155111,
      },
    });

  return (
    <main className="min-h-screen bg-[#F8F7F4] flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E8E5EF] p-8 shadow-sm text-center">
        <div className="text-5xl mb-5">🧑‍🧑‍🧒</div>

        <h1 className="text-2xl font-bold text-[#344054]">Parent Login</h1>

        <p className="mt-3 text-sm text-[#667085]">
          Connect your authorized parent wallet to access FamLify.
        </p>

        {!isConnected ? (
          <button
            onClick={() => connect({ connector: connectors[0] })}
            disabled={isPending}
            className="mt-6 w-full rounded-xl bg-[#8B7DBE] px-5 py-3 text-sm font-medium text-white hover:bg-[#7869AA]"
          >
            {isPending ? "Connecting..." : "Connect MetaMask"}
          </button>
        ) : (
          <div className="mt-6">
            <p className="text-sm text-[#667085]">Connected wallet</p>
            <p className="mt-2 break-all text-sm font-medium text-[#344054]">
              {address}
            </p>
            <p className="mt-2 text-xs text-[#667085]">
              Network: {chain?.name}
            </p>

            {chain?.id !== 11155111 ? (
              <p className="mt-4 text-sm text-red-600">
                Please switch to Sepolia network.
              </p>
            ) : isCheckingRole ? (
              <p className="mt-4 text-sm text-[#667085]">
                Checking parent authorization...
              </p>
            ) : isAuthorizedParent ? (
              <button
                onClick={() => router.push("/parent")}
                className="mt-5 w-full rounded-xl bg-[#8B7DBE] px-5 py-3 text-sm font-medium text-white hover:bg-[#7869AA]"
              >
                Enter as Parent
              </button>
            ) : (
              <p className="mt-4 text-sm text-red-600">
                This wallet is not authorized as a parent.
              </p>
            )}

            <button
              onClick={() => disconnect()}
              className="mt-5 rounded-xl bg-[#F8F7F4] px-5 py-3 text-sm"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
