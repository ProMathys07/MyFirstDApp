const hre = require("hardhat");

async function main() {
    const INITIAL_PRICE = 200000000000; // 2000 USD (8 décimales)
    const MockV3Aggregator = await hre.ethers.getContractFactory("MockV3Aggregator");
    const mockV3Aggregator = await MockV3Aggregator.deploy(INITIAL_PRICE);
    await mockV3Aggregator.waitForDeployment();
    const mockAddress = await mockV3Aggregator.getAddress();
    console.log(`MockV3Aggregator déployé à : ${mockAddress}`);

    const AdvancedStorage = await hre.ethers.getContractFactory("AdvancedStorage");
    const advancedStorage = await AdvancedStorage.deploy(mockAddress);
    await advancedStorage.waitForDeployment();
    const advancedAddress = await advancedStorage.getAddress();
    console.log(`AdvancedStorage déployé à : ${advancedAddress}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
