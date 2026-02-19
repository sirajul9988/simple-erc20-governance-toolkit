const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const Token = await hre.ethers.getContractFactory("GovernanceToken");
  // Arguments: Name, Symbol, Initial Owner Address
  const token = await Token.deploy("GovernanceDAO", "GDAO", deployer.address);

  await token.waitForDeployment();

  console.log("GovernanceToken deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
