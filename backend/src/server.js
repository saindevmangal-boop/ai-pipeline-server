require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const logger = require("./config/logger");
const requestLogger = require("./middleware/requestLogger");
const { helmetMiddleware, apiLimiter } = require("./middleware/security");
const aiRoutes = require("./routes/ai.routes");
const dataRoutes = require("./routes/data.routes");

const app = express();

// Security + parsing
app.use(helmetMiddleware);

const allowedOrigins = (process.env.CLIENT_ORIGIN || "").split(",").filter(Boolean);
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(requestLogger);
app.use("/api", apiLimiter);

// Routes
app.use("/api/ai", aiRoutes);
app.use("/api/data", dataRoutes);

app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Central error handler — replaces stray console.error calls
app.use((err, req, res, next) => {
  logger.error(err.message, { stack: err.stack, path: req.path });
  res.status(err.status || 500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    logger.info("MongoDB connected");
    app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    logger.error("MongoDB connection failed", { error: err.message });
    process.exit(1);
  });

module.exports = app;
