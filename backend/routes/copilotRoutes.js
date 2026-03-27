const express = require("express");
const { CopilotRuntime, OpenAIAdapter } = require("@copilotkit/backend");

const router = express.Router();

const runtime = new CopilotRuntime({
  adapter: new OpenAIAdapter({
    apiKey: process.env.OPENAI_API_KEY
  })
});

router.post("/", async (req, res) => {
  await runtime.handleRequest(req, res);
});

module.exports = router;
