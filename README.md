# Simple ERC20 Governance Toolkit

This repository provides a high-quality, security-focused implementation of an ERC20 token with snapshot and voting capabilities. It is designed for developers who want to launch a community-driven token with modular governance features.

## Technical Stack
* **Language:** Solidity ^0.8.20
* **Framework:** OpenZeppelin Contracts
* **Features:** ERC20Permit (gasless approvals), ERC20Votes (delegation and snapshots).

## Why This Structure?
The code is contained in a single, comprehensive Solidity file to ensure ease of deployment and auditability without navigating complex inheritance trees across multiple directories.

## Installation & Deployment
1. Install dependencies: `npm install @openzeppelin/contracts`
2. Compile using Hardhat or Foundry.
3. Deploy `GovernanceToken.sol` with your chosen Token Name and Symbol.

## Security
This implementation uses the latest OpenZeppelin library standards to mitigate common vulnerabilities like reentrancy and overflow/underflow.
