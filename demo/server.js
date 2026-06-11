const express = require('express');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  const { apiKey, model, messages, system, useThinking, thinkingBudget } = req.body;

  if (!apiKey) {
    return res.status(400).json({ error: 'API key is required.' });
  }

  try {
    const anthropic = new Anthropic({ apiKey });

    const body = {
      model: model || 'claude-sonnet-4-6',
      max_tokens: 8000,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    };

    if (system) {
      body.system = system;
    }

    if (useThinking && model !== 'claude-haiku-4-5-20251001') {
      body.thinking = {
        type: 'enabled',
        budget_tokens: parseInt(thinkingBudget, 10) || 2048
      };
    }

    // Set headers for streaming response
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await anthropic.messages.create({
      ...body,
      stream: true,
    });

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_start' && chunk.content_block && chunk.content_block.type === 'thinking') {
        res.write(JSON.stringify({ type: 'thinking_start' }) + '\n');
      } else if (chunk.type === 'content_block_delta' && chunk.delta) {
        if (chunk.delta.type === 'thinking_delta') {
          res.write(JSON.stringify({ type: 'thinking', text: chunk.delta.thinking }) + '\n');
        } else if (chunk.delta.type === 'text_delta') {
          res.write(JSON.stringify({ type: 'text', text: chunk.delta.text }) + '\n');
        }
      } else if (chunk.type === 'content_block_stop') {
        res.write(JSON.stringify({ type: 'block_stop' }) + '\n');
      }
    }

    res.end();
  } catch (error) {
    console.error('Anthropic API Error:', error);
    res.status(500).json({ error: error.message || 'Error communicating with Anthropic API.' });
  }
});

app.listen(PORT, () => {
  console.log(`Claude Research Demo running at http://localhost:${PORT}`);
});
