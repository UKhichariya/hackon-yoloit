import { NextResponse } from 'next/server';
import { catalogById } from '../../../data/catalog.js';
import { localCart } from '../../../lib/fallback.js';
import { bedrockConfigured, bedrockCart } from '../../../lib/bedrock.js';

export async function POST(request) {
  const { phrase } = await request.json();

  let result;
  try {
    result = bedrockConfigured() ? await bedrockCart(phrase) : localCart(phrase);
  } catch (err) {
    // Never break the demo: fall back locally on any Bedrock error.
    result = { ...localCart(phrase), engine: 'local-fallback (bedrock error)' };
  }

  // Enrich item ids with authoritative catalog details (price) on the server,
  // and drop any hallucinated ids that aren't in the catalog.
  const items = (result.items || [])
    .map((i) => {
      const product = catalogById(i.id);
      if (!product) return null;
      return { id: product.id, name: product.name, price: product.price, reason: i.reason };
    })
    .filter(Boolean);

  const total = items.reduce((sum, i) => sum + i.price, 0);

  return NextResponse.json({
    interpreted_need: result.interpreted_need || '',
    items,
    total,
    clarifying_question: result.clarifying_question || null,
    engine: result.engine
  });
}
