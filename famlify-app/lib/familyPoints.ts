export const FAMILY_POINTS_ADDRESS =
  process.env.NEXT_PUBLIC_FAMILY_POINTS_ADDRESS as `0x${string}`;

export const FAMILY_POINTS_ABI = [
  {
    type: "function",
    name: "awardPoints",
    stateMutability: "nonpayable",
    inputs: [
      { name: "childId", type: "bytes32" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
  type: "function",
  name: "PARENT_ROLE",
  stateMutability: "view",
  inputs: [],
  outputs: [{ name: "", type: "bytes32" }],
},
{
  type: "function",
  name: "hasRole",
  stateMutability: "view",
  inputs: [
    { name: "role", type: "bytes32" },
    { name: "account", type: "address" },
  ],
  outputs: [{ name: "", type: "bool" }],
},
  {
    type: "function",
    name: "getPoints",
    stateMutability: "view",
    inputs: [
      { name: "childId", type: "bytes32" },
    ],
    outputs: [
      { name: "", type: "uint256" },
    ],
  },
] as const;