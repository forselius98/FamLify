// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {FamilyPoints} from "../src/FamilyPoints.sol";

contract DeployFamilyPoints is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(deployerPrivateKey);

        new FamilyPoints();

        vm.stopBroadcast();
    }
}
