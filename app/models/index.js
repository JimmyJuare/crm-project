const { DataTypes, Sequelize } = require("sequelize");
const { environment } = require("../config");
const databaseConfig = require("../config/database")[environment];

const sequelize = databaseConfig.use_env_variable
	? new Sequelize(
			process.env[databaseConfig.use_env_variable],
			databaseConfig,
		)
	: new Sequelize(
			databaseConfig.database,
			databaseConfig.username,
			databaseConfig.password,
			databaseConfig,
		);

const Client = require("./client")(sequelize, DataTypes);

const models = { Client };

for (const model of Object.values(models)) {
	if (typeof model.associate === "function") {
		model.associate(models);
	}
}

module.exports = { sequelize, Sequelize, ...models };