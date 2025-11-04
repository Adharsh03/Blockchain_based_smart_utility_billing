const express = require("express");
const socketIo = require("socket.io");
const cron = require("node-cron");
const http = require("http");
const { writeToInflux } = require("./utils/DbHelper");
const { triggerMonthlyPayment } = require("./utils/TriggerPayment");
const app = express();
const server = http.createServer(app);
const socket = socketIo(server);
const { fetchUsageData } = require('./utils/fetchUsageData');
const { connectMongo, saveDailyUsage } = require('./utils/mongoHelper');
const { mongoConfig } = require("./configs/config");
require('dotenv').config();
const DailyUsage = require('./models/dailyUsage');

connectMongo();
let usageData = {
  waterUsage: 0,
  electricityUsage: 0,
};

setInterval(() => {
  const usageData = {
    waterUsage: Math.random() * 10,
    electricityUsage: Math.random() * 5,
  };
  

  writeToInflux(usageData);
}, 5000)

cron.schedule('0 0 * * *', async () => {
  console.log('Running daily usage task...');
  
  // Fetch usage data from InfluxDB for the last 24 hours
  const usageData = await fetchUsageData();

  // Save the daily total to MongoDB
  await saveDailyUsage(usageData);

  console.log('Daily usage task completed.');
});

setInterval(() => {
  usageData.waterUsage += Math.random() * 10;
  usageData.electricityUsage += Math.random() * 5;

  socket.emit("usage-data", usageData);

  writeToInflux(usageData);
}, 500);

app.get("/", (req, res) => {
  res.send("Home automation server is running...!!");
});

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
