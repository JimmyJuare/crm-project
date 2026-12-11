function createConfig(databaseName, connectionUrl) {
  const config = {
    dialect: "postgres",
    logging: false,
  };

  if (connectionUrl && process.env[connectionUrl]) {
    config.use_env_variable = connectionUrl;
  } else {
    config.database = databaseName;
    config.username = process.env.DB_USER || "postgres";
    config.password = process.env.DB_PASSWORD || "";
    config.host = process.env.DB_HOST || "localhost";
    config.port = Number(process.env.DB_PORT || 5432);
  }

  if (process.env.DB_SSL === "true") {
    config.dialectOptions = {
      ssl: {
        require: true,
        rejectUnauthorized: true,
      },
    };
  }

  return config;
}

module.exports = {
  development: createConfig(process.env.DB_NAME || "crm", "DATABASE_URL"),
  test: createConfig(
    process.env.DB_NAME_TEST || "crm_test",
    process.env.TEST_DATABASE_URL ? "TEST_DATABASE_URL" : null,
  ),
  production: createConfig(process.env.DB_NAME || "crm", "DATABASE_URL"),
};