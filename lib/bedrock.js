import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { buildPrompt } from './prompt.js';

export function bedrockConfigured() {
  return Boolean(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY);
}

export async function bedrockCart(userPhrase) {
  const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION || 'us-east-1' });
  // Runtime model can be Sonnet for speed/cost; prompt was designed on Opus.
  const modelId = process.env.BEDROCK_MODEL_ID || 'anthropic.claude-sonnet-4-5-20250929-v1:0';

  const body = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 800,
    temperature: 0.2,
    messages: [{ role: 'user', content: [{ type: 'text', text: buildPrompt(userPhrase) }] }]
  };

  const command = new InvokeModelCommand({
    modelId,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(body)
  });

  const response = await client.send(command);
  const decoded = JSON.parse(new TextDecoder().decode(response.body));
  const text = decoded?.content?.[0]?.text ?? '';

  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON in model response');
  const parsed = JSON.parse(text.slice(start, end + 1));
  parsed.engine = 'bedrock';
  return parsed;
}
