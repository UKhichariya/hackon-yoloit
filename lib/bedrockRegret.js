import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { buildRegretPrompt } from './regret.js';

// Silent foresight call. Runs AFTER the cart renders; never blocks the UX.
// Uses a Sonnet-class model by default; override with BEDROCK_REGRET_MODEL_ID.
export async function bedrockRegret(userPhrase, cartItems, nowIso, timeoutMs = 5000) {
  const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION || 'us-east-1' });
  const modelId = process.env.BEDROCK_REGRET_MODEL_ID || 'anthropic.claude-sonnet-4-5-20250929-v1:0';

  const body = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 250,
    temperature: 0.3,
    messages: [{ role: 'user', content: [{ type: 'text', text: buildRegretPrompt(userPhrase, cartItems, nowIso) }] }]
  };

  const command = new InvokeModelCommand({
    modelId,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(body)
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await client.send(command, { abortSignal: controller.signal });
    const decoded = JSON.parse(new TextDecoder().decode(response.body));
    const text = decoded?.content?.[0]?.text ?? '';
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error('No JSON in regret response');
    const parsed = JSON.parse(text.slice(start, end + 1));
    parsed.engine = 'bedrock';
    return parsed;
  } finally {
    clearTimeout(timer);
  }
}
