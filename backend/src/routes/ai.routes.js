const express = require("express");
const { generateText } = require("../services/ai.service");
const { aiLimiter } = require("../middleware/security");
const logger = require("../config/logger");

const router = express.Router();

router.post("/generate", aiLimiter, async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "prompt (string) is required" });
    }
    const text = await generateText(prompt);
    res.json({ result: text });
  } catch (err) {
    logger.error("AI generate failed", { error: err.message });
    next(err);
  }
});

module.exports = router;
