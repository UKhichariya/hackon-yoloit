import { CATALOG } from '../data/catalog.js';

// Cart Regret Prevention — foresight prompt builder + safe local fallback.
// Catches the ONE obvious item the user will regret not ordering.

export function buildRegretPrompt(userPhrase, cartItems, nowIso) {
  const catalogLines = CATALOG.map(
    (p) => `id: ${p.id}, name: "${p.name}", category: ${p.category}`
  ).join('\n');
  const cartLines = (cartItems || [])
    .map((i) => `id: ${i.id}, name: "${i.name}"`)
    .join('\n') || '(empty)';

  return `You are a foresight layer for a shopping assistant. The user has a cart. Your only job is to catch the ONE obvious thing they'll regret not ordering — like a friend saying "wait, did you think about—"

Current time: ${nowIso}
User's original phrase: "${userPhrase}"
Items already in cart:
${cartLines}
Catalog:
${catalogLines}

Rules:
- Suggest at most ONE item. If nothing is an obvious gap, return suggest: false.
- Must be in the catalog. Must not already be in the cart.
- Must be specific to THIS situation, not just popular.
- Nudge copy = casual and concerned, never salesy.

Return ONLY valid JSON:
{
  "suggest": true,
  "item": {
    "id": <catalog id>,
    "name": "<item name>",
    "nudge": "<one casual line e.g. 'a spoon to give the syrup?'>"
  }
}

If nothing fits: { "suggest": false, "item": null }`;
}

// Deterministic local fallback for offline demos.
//
// Design: pick a companion that is a genuine "gap" for the situation, ranked so
// the most situation-specific rule wins. The dupe guard below skips anything
// already in the cart, so a generic cart that already contains the companion
// simply falls through to the next candidate (or suggest:false).
const COMPANION_RULES = [
  // weight: higher = more situation-specific, evaluated as a ranked list
  { weight: 5, match: /\b(kid|child|baby|infant|toddler)\b/i, and: /fever|sick|temperature|unwell/i, suggestId: 57, nudge: "some cup soup? easy to get a sick kid to eat something warm" },
  { weight: 4, match: /cough|throat|congest/i, suggestId: 4, nudge: "cough syrup as well? the throat usually follows a fever" },
  { weight: 4, match: /\bcut|wound|bleeding|injur/i, suggestId: 6, nudge: "antiseptic to clean it first? bandages alone won't stop infection" },
  { weight: 4, match: /hangover|drunk|rough morning|too much last night/i, suggestId: 7, nudge: "an antacid? the stomach usually needs it the morning after" },
  { weight: 4, match: /power cut|no electricity|blackout|load ?shedding/i, suggestId: 78, nudge: "a power bank? candles won't keep your phone alive" },
  { weight: 3, match: /party|guests|friends|people (coming|over)|gathering/i, suggestId: 41, nudge: "tea for after? guests almost always want chai" },
  { weight: 3, match: /baby|infant|newborn/i, suggestId: 21, nudge: "baby wipes? you'll reach for them sooner than you think" },
  { weight: 3, match: /rain|monsoon|storm|getting wet/i, suggestId: 80, nudge: "an umbrella? the rain isn't letting up" },
  { weight: 2, match: /fever|sick|unwell|temperature/i, suggestId: 8, nudge: "an electrolyte drink? helps keep fluids up" },
  { weight: 2, match: /midnight|late night|can'?t sleep|study|exam/i, suggestId: 63, nudge: "an energy drink to keep you going?" },
  { weight: 2, match: /hungry|noodle|snack|food/i, suggestId: 22, nudge: "a cold drink to go with it?" },
  { weight: 2, match: /cook|dinner|lunch|recipe|sabzi|curry/i, suggestId: 48, nudge: "onions? almost every dish starts with them" },
  { weight: 1, match: /period|cramps/i, suggestId: 1, nudge: "paracetamol for the cramps?" }
];

export function localRegret(userPhrase, cartItems = []) {
  const text = userPhrase || '';
  const inCart = new Set((cartItems || []).map((i) => i.id));

  // Collect all matching rules, prefer higher weight, then first listed.
  const candidates = COMPANION_RULES
    .filter((r) => r.match.test(text) && (!r.and || r.and.test(text)))
    .sort((a, b) => b.weight - a.weight);

  for (const rule of candidates) {
    if (inCart.has(rule.suggestId)) continue; // never suggest a dupe
    const product = CATALOG.find((p) => p.id === rule.suggestId);
    if (product) {
      return {
        suggest: true,
        item: { id: product.id, name: product.name, nudge: rule.nudge },
        engine: 'local-fallback'
      };
    }
  }
  return { suggest: false, item: null, engine: 'local-fallback' };
}
