// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {FamilyPoints} from "../src/FamilyPoints.sol";

contract FamilyPointsTest is Test {
    FamilyPoints familyPoints;

    address parent = address(0xBEEF);
    address outsider = address(0xCAFE);
    bytes32 childId = keccak256("child-1");

    function setUp() public {
        familyPoints = new FamilyPoints();
    }

    function testAdminCanAddParent() public {
        familyPoints.addParent(parent);

        assertTrue(familyPoints.hasRole(familyPoints.PARENT_ROLE(), parent));
    }

    function testAuthorizedParentCanAwardPoints() public {
        familyPoints.addParent(parent);

        vm.prank(parent);
        familyPoints.awardPoints(childId, 10);

        assertEq(familyPoints.getPoints(childId), 10);
    }

    function testOnlyAdminCanAddParent() public {
        vm.expectRevert();
        vm.prank(outsider);
        familyPoints.addParent(parent);
    }

    function testNonParentCannotAwardPoints() public {
        vm.expectRevert();
        vm.prank(outsider);
        familyPoints.awardPoints(childId, 10);
    }

    function testAdminCanRemoveParent() public {
        familyPoints.addParent(parent);
        familyPoints.removeParent(parent);

        assertFalse(familyPoints.hasRole(familyPoints.PARENT_ROLE(), parent));
    }
    function testRemovedParentCannotAwardPoints() public {
        familyPoints.addParent(parent);
        familyPoints.removeParent(parent);

        vm.expectRevert();
        vm.prank(parent);
        familyPoints.awardPoints(childId, 10);
    }

    function testCannotAwardZeroAmount() public {
        familyPoints.addParent(parent);

        vm.expectRevert(bytes("Amount must be greater than zero"));
        vm.prank(parent);
        familyPoints.awardPoints(childId, 0);
    }

    function testCannotAwardToZeroChildId() public {
        familyPoints.addParent(parent);

        vm.expectRevert(bytes("Invalid child ID"));
        vm.prank(parent);
        familyPoints.awardPoints(bytes32(0), 10);
    }
}
