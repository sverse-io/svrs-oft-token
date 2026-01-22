// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@layerzerolabs/oapp-evm/contracts/oft/OFT.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * SVRSOFT
 * - OFT v2 token
 * - No lock / vesting
 * - Mint initial supply only on mainChain
 */
contract SVRSOFT is OFT, Ownable {
    uint32 public immutable chainId;
    uint32 public immutable mainChain;

    constructor(
        string memory name_,
        string memory symbol_,
        address lzEndpoint_,
        address delegate_, // usually deployer or multisig
        uint32 chainId_,
        uint32 mainChain_,
        address supplyOwner_, // receives initial supply on main chain
        uint256 initialSupply_
    ) OFT(name_, symbol_, lzEndpoint_, delegate_) Ownable(delegate_) {
        require(delegate_ != address(0), "delegate=0");
        require(supplyOwner_ != address(0), "supplyOwner=0");
        require(lzEndpoint_ != address(0), "endpoint=0");

        chainId = chainId_;
        mainChain = mainChain_;

        // mint only on the configured main chain
        if (chainId_ == mainChain_) {
            _mint(supplyOwner_, initialSupply_);
        }
    }

    /// Convenience: move both OFT delegate + Ownable owner in one call.
    function transferDelegateAndOwnership(
        address newDelegate
    ) external onlyOwner {
        require(newDelegate != address(0), "delegate=0");
        _setDelegate(newDelegate);
        _transferOwnership(newDelegate);
    }

    /// Convenience: set OFT peers for multiple eids
    function initPeerOnEids(
        uint32[] calldata eids,
        bytes32[] calldata peers
    ) external onlyOwner {
        require(eids.length == peers.length, "len mismatch");
        for (uint256 i = 0; i < eids.length; i++) {
            _setPeer(eids[i], peers[i]);
        }
    }
}
