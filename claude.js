const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-4-6";

/**
 * Calls the Claude Messages API and returns parsed JSON from the response text.
 * Expects the prompt to instruct Claude to reply with JSON only.
 */
async function callClaudeJSON(prompt, { maxTokens = 1500 } = {}) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Copy .env.example to .env and add your key."
    );
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Claude API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text = (data.content || [])
    .map((block) => block.text || "")
    .join("")
    .replace(/```json|```/g, "")
    .trim();

  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`Failed to parse Claude response as JSON: ${text.slice(0, 300)}`);
  }
}

module.exports = { callClaudeJSON };
