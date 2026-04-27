import { ethers, network } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  const admin = process.env.ADMIN_ADDRESS || deployer.address;
  const minBetEth = process.env.MIN_BET_ETH || "0.01";
  const minBetAmount = ethers.parseEther(minBetEth);

  const Lottery = await ethers.getContractFactory("BlockchainLottery");
  const lottery = await Lottery.deploy(minBetAmount, admin);
  await lottery.waitForDeployment();

  console.log("Network:", network.name);
  console.log("Deployer:", deployer.address);
  console.log("Admin:", admin);
  console.log("Min Bet (ETH):", minBetEth);
  console.log("BlockchainLottery:", await lottery.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
