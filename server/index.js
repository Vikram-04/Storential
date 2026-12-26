const app = require("./app");
const config = require("./utils/config");
const logger = require("./utils/logger");
app.listen(config.PORT, () => {
  logger.info(`Server: http://localhost:${config.PORT}`);
  logger.info(`Health: http://localhost:${config.PORT}/health`);
  logger.info(`Google maps API:`, config.gmapsAPI ? "configured" : "missing");
  logger.info(`Census API:`, config.censusAPI ? "configured" : "missing");
  logger.info(`Grok API:`, config.grokAPI ? "configured" : "missing");
});
