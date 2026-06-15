// Panic Score Interpreter — prompt builder + deterministic local fallback.
// Kept in one file per spec so the fallback lives beside the prompt.

export function buildPanicPrompt(userPhrase, nowIso) {
  return `You are an urgency classifier for a shopping assistant.

Current time: ${nowIso}
User input: "${userPhrase}"

Analyze for: ALL CAPS, exclamation marks, fragmented grammar, words like urgent/emergency/asap/help/quick, emotional language, and late-night timestamp (10pm–4am raises baseline score).

Return ONLY valid JSON:
{
  "panic_score": <1–10>,
  "urgency_mode": <true if score >= 7>,
  "urgency_label": "<'Emergency Mode' | 'Urgent' | 'Express' | null if score < 4>",
  "estimated_delivery_minutes": <45 if score < 4 | 23 if 4–6 | 15 if 7+>
}`;
}

// Map a raw score (1-10) to the derived fields, matching the prompt contract.
function deriveFromScore(score) {
  const panic_score = Math.max(1, Math.min(10, Math.round(score)));
  let urgency_label = null;
  if (panic_score >= 7) urgency_label = 'Emergency Mode';
  else if (panic_score >= 5) urgency_label = 'Urgent';
  else if (panic_score >= 4) urgency_label = 'Express';

  let estimated_delivery_minutes = 45;
  if (panic_score >= 7) estimated_delivery_minutes = 15;
  else if (panic_score >= 4) estimated_delivery_minutes = 23;

  return {
    panic_score,
    urgency_mode: panic_score >= 7,
    urgency_label,
    estimated_delivery_minutes
  };
}

// Deterministic local classifier used when the Bedrock call fails or times out.
export function localPanic(userPhrase, now = new Date()) {
  const text = userPhrase || '';
  let score = 2; // calm baseline

  // ALL CAPS words (length >= 2 to ignore stray single letters).
  const words = text.split(/\s+/).filter(Boolean);
  const capsWords = words.filter((w) => w.length >= 2 && w === w.toUpperCase() && /[A-Z]/.test(w));
  score += Math.min(3, capsWords.length);

  // Exclamation marks.
  const bangs = (text.match(/!/g) || []).length;
  score += Math.min(2, bangs);

  // Urgency keywords.
  const kw = /\b(urgent|emergency|asap|help|quick|now|immediately|hurry|fast|right now|please)\b/gi;
  const kwHits = (text.match(kw) || []).length;
  score += Math.min(3, kwHits);

  // Emotional / distress language.
  if (/\b(crying|panic|scared|worried|dying|can'?t|stuck|nothing|out of)\b/i.test(text)) score += 1;

  // Fragmented grammar heuristic: short, no sentence punctuation but multiple needs.
  if (words.length >= 3 && !/[.?]/.test(text) && words.length <= 8) score += 1;

  // Late-night baseline bump (10pm–4am).
  const hour = now.getHours();
  if (hour >= 22 || hour < 4) score += 1;

  return { ...deriveFromScore(score), engine: 'local-fallback' };
}

export { deriveFromScore };
