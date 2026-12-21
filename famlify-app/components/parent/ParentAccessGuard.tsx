"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAccount, useReadContract } from "wagmi";
import { keccak256, stringToHex } from "viem";
import { FAMILY_POINTS_ADDRESS, FAMILY_POINTS_ABI } from "@/lib/familyPoints";

export default function ParentAccessGuard({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { address, isConnected, chain, status } = useAccount();

  const parentRole = keccak256(stringToHex("PARENT_ROLE"));

  const {
    data: isAuthorizedParent,
    isLoading,
    isError,
  } = useReadContract({
    address: FAMILY_POINTS_ADDRESS,
    abi: FAMILY_POINTS_ABI,
    functionName: "hasRole",
    args: address ? [parentRole, address] : undefined,
    query: {
      enabled: Boolean(address) && chain?.id === 11155111,
    },
  });

  useEffect(() => {
    if (status === "connecting" || status === "reconnecting") {
      return;
    }

    if (!isConnected || chain?.id !== 11155111) {
      router.replace("/parent/login");
      return;
    }

    if (!isLoading && (isError || isAuthorizedParent === false)) {
      router.replace("/parent/login");
    }
  }, [
    status,
    isConnected,
    chain,
    isLoading,
    isError,
    isAuthorizedParent,
    router,
  ]);

  if (
    status !== "connected" ||
    !isConnected ||
    chain?.id !== 11155111 ||
    isLoading ||
    isError ||
    isAuthorizedParent !== true
  ) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center">
        <p className="text-sm text-[#667085]">Checking parent access...</p>
      </div>
    );
  }

  return <>{children}</>;
}
