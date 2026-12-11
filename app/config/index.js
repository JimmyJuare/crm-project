require("dotenv").config();

module.exports = {
  environment: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
};