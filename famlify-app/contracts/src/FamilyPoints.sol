// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

contract FamilyPoints is AccessControl {
    bytes32 public constant PARENT_ROLE = keccak256("PARENT_ROLE");

    mapping(bytes32 => uint256) private points;

    event PointsAwarded(
        bytes32 indexed childId,
        uint256 amount,
        address indexed parent
    );

    event ParentAdded(address indexed parent);
    event ParentRemoved(address indexed parent);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    function awardPoints(
        bytes32 childId,
        uint256 amount
    ) external onlyRole(PARENT_ROLE) {
        require(childId != bytes32(0), "Invalid child ID");
        require(amount > 0, "Amount must be greater than zero");

        points[childId] += amount;

        emit PointsAwarded(childId, amount, msg.sender);
    }

    function getPoints(bytes32 childId) external view returns (uint256) {
        return points[childId];
    }

    function addParent(address parent) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(parent != address(0), "Invalid parent address");
        require(!hasRole(PARENT_ROLE, parent), "Already a parent");

        _grantRole(PARENT_ROLE, parent);

        emit ParentAdded(parent);
    }

    function removeParent(
        address parent
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(hasRole(PARENT_ROLE, parent), "Not a parent");

        _revokeRole(PARENT_ROLE, parent);

        emit ParentRemoved(parent);
    }
}
