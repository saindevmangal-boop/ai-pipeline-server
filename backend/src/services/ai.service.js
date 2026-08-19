const Anthropic = require("@anthropic-ai/sdk");
const logger = require("../config/logger");

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Set USE_MOCK_AI=true in .env to test without spending real Anthropic credits.
// Flip to false once billing is set up.
const USE_MOCK_AI = process.env.USE_MOCK_AI === "true";

async function generateText(prompt, { maxTokens = 500 } = {}) {
  if (USE_MOCK_AI) {
    logger.debug("USE_MOCK_AI is on — returning a fake response instead of calling Anthropic");
    return `[MOCK RESPONSE] You asked: "${prompt}"`;
  }

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: maxTokens,
    messages: [{ role: "user", content: prompt }],
  });
  return response.content.map((c) => c.text || "").join("\n");
}

async function enrichPayload(payload) {
  if (USE_MOCK_AI) {
    logger.debug("USE_MOCK_AI is on — returning fake enrichment instead of calling Anthropic");
    return {
      category: "mock-category",
      tags: ["mock", "test", "no-billing"],
      summary: `[MOCK] Auto-summary for "${payload.title || "entry"}"`,
    };
  }

  const prompt = `
You are a data enrichment engine. Given this JSON payload, return ONLY a JSON object
(no markdown, no preamble) with keys: "category" (string), "tags" (array of 3-5 strings),
and "summary" (one sentence).

Payload:
${JSON.stringify(payload)}
`.trim();

  try {
    const raw = await generateText(prompt, { maxTokens: 300 });
    const clean = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (err) {
    logger.error("Enrichment failed", { error: err.message });
    return { category: "uncategorized", tags: [], summary: "" };
  }
}

module.exports = { generateText, enrichPayload };