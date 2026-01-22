import { expect } from "chai";
import { ethers } from "hardhat";

describe("SVRSOFT", function () {
  it("deploys and mints on mainChain", async () => {
    const [deployer, owner] = await ethers.getSigners();

    // For local test, we use a dummy endpoint address (non-zero) just to satisfy constructor checks.
    const dummyEndpoint = ethers.Wallet.createRandom().address;

    const Token = await ethers.getContractFactory("SVRSOFT");
    const initialSupply = ethers.parseUnits("1000", 18);

    const token = await Token.deploy(
      "Sverse",
      "SVRS",
      dummyEndpoint,
      deployer.address,
      1,  // chainId
      1,  // mainChain => should mint
      owner.address,
      initialSupply
    );

    await token.waitForDeployment();

    const bal = await token.balanceOf(owner.address);
    expect(bal).to.equal(initialSupply);
  });
});
