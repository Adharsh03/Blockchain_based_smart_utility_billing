// utils/fetchUsageData.js
const { InfluxDB } = require('@influxdata/influxdb-client');
const { dbConfig } = require('../configs/config');

// Setup InfluxDB client
const influxDB = new InfluxDB({
  url: dbConfig.INFLUX_URL,
  token: dbConfig.INFLUX_TOKEN,
});

const queryApi = influxDB.getQueryApi(dbConfig.INFLUX_ORG);

const fetchUsageData = async () => {
  const query = `
    from(bucket: "${dbConfig.INFLUX_BUCKET}")
      |> range(start: -24h) // Fetch data from last 24 hours
      |> filter(fn: (r) => r._measurement == "sensor_usage")
      |> filter(fn: (r) => r._field == "waterUsage" or r._field == "electricityUsage")
      |> sum()
  `;

  const usageData = { waterUsage: 0, electricityUsage: 0 };

  await queryApi.collectRows(query).then((rows) => {
    rows.forEach((row) => {
      if (row._field === 'waterUsage') usageData.waterUsage += row._value;
      if (row._field === 'electricityUsage') usageData.electricityUsage += row._value;
    });
  }).catch((err) => {
    console.error(`Error querying InfluxDB: ${err}`);
  });

  return usageData;
};

module.exports = { fetchUsageData };
