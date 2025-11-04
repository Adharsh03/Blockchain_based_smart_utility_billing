const mongoose = require('mongoose');
const { mongoConfig, dbConfig } = require('../configs/config');

const connectMongo = async () => {
  try {
    await mongoose.connect(mongoConfig.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('MongoDB connection error: ', err);
    throw err;
  }
};


// Save daily usage to MongoDB
const saveDailyUsage = async (usageData) => {
  try {
    const dailyUsage = new DailyUsage({
      waterUsage: usageData.waterUsage,
      electricityUsage: usageData.electricityUsage,
    });

    const result = await dailyUsage.save();
    console.log('Daily usage saved to MongoDB:', result);
  } catch (err) {
    console.error('Error saving to MongoDB: ', err);
  }
};

module.exports = { connectMongo, saveDailyUsage };
