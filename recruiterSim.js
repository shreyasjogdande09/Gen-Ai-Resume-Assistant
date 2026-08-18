const express = require("express");
const { callClaudeJSON } = require("../lib/claude");
const { recruiterSimulationPrompt } = require("../prompts");

const router = express.Router();

router.post("/", async (req, res) => {
  const { resume, jobDescription } = req.body || {};

  if (!resume || !jobDescription) {
    return res.status(400).json({ error: "Both 'resume' and 'jobDescription' are required." });
  }

  try {
    const result = await callClaudeJSON(recruiterSimulationPrompt(resume, jobDescription), {
      maxTokens: 1500,
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
