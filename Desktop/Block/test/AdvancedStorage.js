const { expect } = require("chai");
const hre = require("hardhat");

describe("AdvancedStorage", function () {
    let advancedStorage;
    let mockV3Aggregator;
    const INITIAL_PRICE = 200000000000; // 2000 USD (8 décimales)

    beforeEach(async function () {
        const MockV3Aggregator = await hre.ethers.getContractFactory("MockV3Aggregator");
        mockV3Aggregator = await MockV3Aggregator.deploy(INITIAL_PRICE);

        const AdvancedStorage = await hre.ethers.getContractFactory("AdvancedStorage");
        advancedStorage = await AdvancedStorage.deploy(await mockV3Aggregator.getAddress());
    });

    it("Devrait retourner le prix initial de l'oracle", async function () {
        expect(await advancedStorage.getLatestPrice()).to.equal(INITIAL_PRICE);
    });

    it("Devrait mettre à jour et récupérer le hash IPFS", async function () {
        const hash = "QmTest123";
        await advancedStorage.setMetadata(hash);
        expect(await advancedStorage.ipfsMetadataHash()).to.equal(hash);
    });

    it("Devrait mettre à jour la valeur", async function () {
        await advancedStorage.setValue(456);
        expect(await advancedStorage.value()).to.equal(456);
    });
});
