// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HomeAutomationPayment {
    struct UtilityUsage {
        uint256 waterUnits;
        uint256 electricityUnits;
        uint256 totalCost;
    }

    address public owner;
    uint256 public waterRate;
    uint256 public electricityRate;

    mapping(address => UtilityUsage) public userUsage;

    event PaymentReceived(address indexed payer, uint256 amount);
    event UtilityUsageRecorded(
        address indexed user,
        uint256 waterUnits,
        uint256 electricityUnits,
        uint256 totalCost
    );
    event WaterRateUpdated(uint256 newWaterRate);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can execute this");
        _;
    }

    constructor(uint256 _waterRate, uint256 _electricityRate) {
        owner = msg.sender; 
        waterRate = _waterRate;
        electricityRate = _electricityRate;
    }

    function payForUtilities(uint256 waterUnits, uint256 electricityUnits)
        external
        payable
    {
        uint256 totalCost = calculateCost(waterUnits, electricityUnits);
        require(msg.value >= totalCost, "Insufficient payment.");

        userUsage[msg.sender].waterUnits += waterUnits;
        userUsage[msg.sender].electricityUnits += electricityUnits;
        userUsage[msg.sender].totalCost += totalCost;

        emit PaymentReceived(msg.sender, msg.value);
        emit UtilityUsageRecorded(
            msg.sender,
            waterUnits,
            electricityUnits,
            totalCost
        );

        // Refund excess payment if the user overpays
        if (msg.value > totalCost) {
            payable(msg.sender).transfer(msg.value - totalCost);
        }
    }

    function calculateCost(uint256 waterUnits, uint256 electricityUnits)
        internal
        view
        returns (uint256)
    {
        return (waterUnits * waterRate) + (electricityUnits * electricityRate);
    }

    function getUserUtilityUsage(address user)
        external
        view
        returns (
            uint256 waterUnits,
            uint256 electricityUnits,
            uint256 totalCost
        )
    {
        UtilityUsage storage usage = userUsage[user];
        return (usage.waterUnits, usage.electricityUnits, usage.totalCost);
    }

    function updateWaterRate(uint256 _newWaterRate) external onlyOwner {
        waterRate = _newWaterRate;
        emit WaterRateUpdated(_newWaterRate);
    }
}
