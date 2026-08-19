const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
    category: { type: String, default: "uncategorized" },
    tags: [{ type: String }],
    summary: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Entry", entrySchema);
