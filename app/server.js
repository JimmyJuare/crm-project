const { port } = require("./config");
const app = require("./app");
const { sequelize } = require("./models");

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connection established.");

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };