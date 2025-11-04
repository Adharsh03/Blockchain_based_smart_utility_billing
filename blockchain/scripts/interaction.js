const { ethers } = require("hardhat");

async function interactWithContracts() {
    const [deployer] = await ethers.getSigners();

    const paymentContractAddress = "0x97Fa3c51B09A23065962efF860d39A6c7A44FC79";

    const paymentContract = await ethers.getContractAt(
        "HomeAutomationPayment",
        paymentContractAddress
    );

    try {
        const waterUnits = 10;
        const electricityUnits = 5;

        const waterRate = ethers.parseUnits("0.01", "ether");  
        const electricityRate = ethers.parseUnits("0.02", "ether"); 
        
        const totalBill = waterRate * BigInt(waterUnits) + electricityRate * BigInt(electricityUnits);
        console.log(`Total Bill: ${ethers.formatUnits(totalBill, "ether")} ETH`);

        const payTx = await paymentContract.payForUtilities(waterUnits, electricityUnits, {
            value: totalBill,
        });
        await payTx.wait();
        console.log(`Paid for ${waterUnits} units of water and ${electricityUnits} units of electricity`);

        const {
            waterUnits: updatedWaterUsage,
            electricityUnits: updatedElectricityUsage,
            totalCost
        } = await paymentContract.getUserUtilityUsage(deployer.address);
        
        console.log(`Updated Water Usage: ${updatedWaterUsage.toString()}`);
        console.log(`Updated Electricity Usage: ${updatedElectricityUsage.toString()}`);
        console.log(`Total Cost: ${ethers.formatUnits(totalCost, "ether")} ETH`);
        
    } catch (error) {
        console.error("Error during payment:", error);
    }
}

interactWithContracts()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error("Error:", err);
        process.exit(1);
    });
