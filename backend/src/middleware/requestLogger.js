const morgan = require("morgan");
const logger = require("../config/logger");

// Route morgan's HTTP access log lines through winston instead of console.log
const stream = {
  write: (message) => logger.http(message.trim()),
};

const requestLogger = morgan(
  process.env.NODE_ENV === "production" ? "combined" : "dev",
  { stream }
);

module.exports = requestLogger;
