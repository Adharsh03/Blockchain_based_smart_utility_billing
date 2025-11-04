const { ethers } = require("hardhat");

async function deployContract() {
    const [deployer] = await ethers.getSigners();
    console.log("Deployer address:", deployer.address);

    const paymentContract = await ethers.getContractFactory("HomeAutomationPayment");

    const waterRate = ethers.parseUnits("0.01", "ether");  
    const electricityRate = ethers.parseUnits("0.02", "ether");
    const paymentDeployment = await paymentContract.deploy(waterRate, electricityRate);
    await paymentDeployment.waitForDeployment();

    console.log("Deployed Payment contract at:", await paymentDeployment.getAddress());
}

deployContract()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error("Error during deployment:", err);
        process.exit(1);
    });
