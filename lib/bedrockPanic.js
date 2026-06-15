import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { buildPanicPrompt } from './panic.js';

// Fast, cheap urgency classification — runs in parallel with the cart call.
// Uses a Haiku-class model by default; override with BEDROCK_PANIC_MODEL_ID.
export async function bedrockPanic(userPhrase, nowIso, timeoutMs = 4000) {
  const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION || 'us-east-1' });
  const modelId = process.env.BEDROCK_PANIC_MODEL_ID || 'anthropic.claude-haiku-4-5-20251001-v1:0';

  const body = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 200,
    temperature: 0,
    messages: [{ role: 'user', content: [{ type: 'text', text: buildPanicPrompt(userPhrase, nowIso) }] }]
  };

  const command = new InvokeModelCommand({
    modelId,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(body)
  });

  // Abort if the classifier is slow so it never delays the cart UX.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await client.send(command, { abortSignal: controller.signal });
    const decoded = JSON.parse(new TextDecoder().decode(response.body));
    const text = decoded?.content?.[0]?.text ?? '';
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error('No JSON in panic response');
    const parsed = JSON.parse(text.slice(start, end + 1));
    parsed.engine = 'bedrock';
    return parsed;
  } finally {
    clearTimeout(timer);
  }
}
