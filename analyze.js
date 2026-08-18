const express = require("express");
const { callClaudeJSON } = require("../lib/claude");
const { analysisPrompt } = require("../prompts");

const router = express.Router();

router.post("/", async (req, res) => {
  const { resume, jobDescription } = req.body || {};

  if (!resume || !jobDescription) {
    return res.status(400).json({ error: "Both 'resume' and 'jobDescription' are required." });
  }

  try {
    const result = await callClaudeJSON(analysisPrompt(resume, jobDescription), {
      maxTokens: 2000,
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
