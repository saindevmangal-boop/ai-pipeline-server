const express = require("express");
const Entry = require("../models/Entry.model");
const { enrichPayload } = require("../services/ai.service");
const logger = require("../config/logger");

const router = express.Router();

// Create + auto-enrich
router.post("/", async (req, res, next) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res.status(400).json({ error: "title and body are required" });
    }

    const enrichment = await enrichPayload({ title, body });

    const entry = await Entry.create({
      title,
      body,
      category: enrichment.category,
      tags: enrichment.tags,
      summary: enrichment.summary,
    });

    logger.info("Entry created", { id: entry._id });
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
});

// List all
router.get("/", async (req, res, next) => {
  try {
    const entries = await Entry.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    next(err);
  }
});

// Get one
router.get("/:id", async (req, res, next) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) return res.status(404).json({ error: "Entry not found" });
    res.json(entry);
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete("/:id", async (req, res, next) => {
  try {
    const entry = await Entry.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ error: "Entry not found" });
    logger.info("Entry deleted", { id: req.params.id });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
