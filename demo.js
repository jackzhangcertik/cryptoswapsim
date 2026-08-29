const { ethers } = require("hardhat");

const coins = (n) => ethers.parseUnits(n.toString(), 18);
const show = (n) => ethers.formatUnits(n, 18);

async function main() {
  const [bank, alice, bob] = await ethers.getSigners();
  const gold = await ethers.deployContract("Coin", ["Gold", "GLD", coins(100)]);
  const silver = await ethers.deployContract("Coin", ["Silver", "SLV", coins(100)]);
  const exchange = await ethers.deployContract("Exchange");

  // Alice gold Bob silver
  await gold.transfer(alice, coins(10));
  await silver.transfer(bob, coins(20));

  // 10GLD -> 20SLV w alice swapping
  await gold.connect(alice).approve(exchange, coins(10));
  await silver.connect(bob).approve(exchange, coins(20));
  await exchange.connect(alice).swap(gold, coins(10), bob, silver, coins(20));

  console.log("Alice:", show(await gold.balanceOf(alice)), "GLD", show(await silver.balanceOf(alice)), "SLV");
  console.log("Bob:", show(await gold.balanceOf(bob)), "GLD", show(await silver.balanceOf(bob)), "SLV");
}
main().catch(console.error);
