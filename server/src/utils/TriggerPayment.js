function triggerMonthlyPayment(usageData) {
  const waterUnits = usageData.waterUsage;
  const electricityUnits = usageData.electricityUsage;
  const waterRate = 10;
  const electricityRate = 15;
  const totalPayment =
    waterUnits * waterRate + electricityUnits * electricityRate;
  console.log(
    `Processing payment for Water: ${waterUnits} units, Electricity: ${electricityUnits} units.`
  );
  console.log(`Total Payment: ${totalPayment} tokens.`);
}
module.exports = { triggerMonthlyPayment };
