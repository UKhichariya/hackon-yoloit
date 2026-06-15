import { NextResponse } from 'next/server';
import { bedrockConfigured } from '../../../lib/bedrock.js';
import { localPanic, deriveFromScore } from '../../../lib/panic.js';
import { bedrockPanic } from '../../../lib/bedrockPanic.js';

export async function POST(request) {
  const { phrase } = await request.json();
  const nowIso = new Date().toISOString();

  let result;
  try {
    result = bedrockConfigured() ? await bedrockPanic(phrase, nowIso) : localPanic(phrase);
  } catch (err) {
    // On any Bedrock failure or timeout, fall back to the local classifier.
    result = { ...localPanic(phrase), engine: 'local-fallback (bedrock error)' };
  }

  // Normalize: always derive label / mode / ETA from the score so the Bedrock
  // and local paths can never disagree on the same score. Keeps the UI stable.
  const score = Number(result?.panic_score);
  if (Number.isFinite(score)) {
    const derived = deriveFromScore(score);
    result = { ...result, ...derived };
  }

  return NextResponse.json(result);
}
