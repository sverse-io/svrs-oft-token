import { ethers } from "hardhat";
import "dotenv/config";

function mustEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env ${name}`);
  return v;
}

async function main() {
  const name = process.env.TOKEN_NAME ?? "Sverse";
  const symbol = process.env.TOKEN_SYMBOL ?? "SVRS";

  const endpoint = mustEnv("LZ_ENDPOINT");
  const tokenOwner = mustEnv("TOKEN_OWNER");
  const delegate = mustEnv("DELEGATE");

  const chainId = Number(mustEnv("CHAIN_ID"));
  const mainChain = Number(mustEnv("MAIN_CHAIN"));

  const initialSupplyHuman = process.env.INITIAL_SUPPLY ?? "1000000000";
  const initialSupply = ethers.parseUnits(initialSupplyHuman, 18);

  const Token = await ethers.getContractFactory("SVRSOFT");
  const token = await Token.deploy(
    name,
    symbol,
    endpoint,
    delegate,
    chainId,
    mainChain,
    tokenOwner,
    initialSupply
  );

  await token.waitForDeployment();
  console.log("SVRSOFT deployed to:", await token.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
