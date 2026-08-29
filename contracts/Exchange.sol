// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
contract Exchange {
    function swap(
        IERC20 coinA,
        uint256 amountA,
        address other,
        IERC20 coinB,
        uint256 amountB
    ) public {
        coinA.transferFrom(msg.sender, other, amountA);
        coinB.transferFrom(other, msg.sender, amountB);
    }
}
