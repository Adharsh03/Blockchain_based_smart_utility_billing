const { InfluxDB, Point } = require("@influxdata/influxdb-client");
const { dbConfig } = require("../configs/config");
const influxDB = new InfluxDB({
  url: dbConfig.INFLUX_URL,
  token: dbConfig.INFLUX_TOKEN,
});
const writeApi = influxDB.getWriteApi(
  dbConfig.INFLUX_ORG,
  dbConfig.INFLUX_BUCKET,
  "ns"
);
const writeToInflux = (data) => {
  const point = new Point("sensor_usage")
    .floatField("waterUsage", data.waterUsage)
    .floatField("electricityUsage", data.electricityUsage);

  writeApi.writePoint(point);
  writeApi.flush();
};
module.exports = { writeToInflux };
