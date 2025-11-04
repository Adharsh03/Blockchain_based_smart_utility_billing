require("dotenv").config();
const dbConfig = {
  INFLUX_URL: process.env.INFLUX_URL,
  INFLUX_TOKEN: process.env.INFLUX_TOKEN,
  INFLUX_ORG: process.env.INFLUX_ORG,
  INFLUX_BUCKET: process.env.INFLUX_BUCKET,
};

const mongoConfig = {
  MONGO_URI: process.env.MONGO_URI,
};

const mailConfig = {
  GMAIL_USER: process.env.GMAIL_USER,
  GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,
};
module.exports = { dbConfig, mongoConfig   };
