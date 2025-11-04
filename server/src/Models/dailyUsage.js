const mongoose = require('mongoose');

// Define a schema for daily usage
const dailyUsageSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    waterUsage: { type: Number, required: true },
    electricityUsage: { type: Number, required: true },
  });
  
  // Create a model for daily usage
  const DailyUsage = mongoose.model('DailyUsage', dailyUsageSchema);
  