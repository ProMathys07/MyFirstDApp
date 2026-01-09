const { expect } = require("chai");
const hre = require("hardhat");

describe("SimpleStorage", function () {
    let simpleStorage;

    beforeEach(async function () {
        const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
        simpleStorage = await SimpleStorage.deploy();
    });

    it("Devrait retourner la valeur initiale de 100", async function () {
        expect(await simpleStorage.getValue()).to.equal(100);
    });

    it("Devrait mettre à jour la valeur", async function () {
        await simpleStorage.setValue(42);
        expect(await simpleStorage.getValue()).to.equal(42);
    });
});
