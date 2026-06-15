import { NextResponse } from 'next/server';
import { catalogById } from '../../../data/catalog.js';
import { bedrockConfigured } from '../../../lib/bedrock.js';
import { localRegret } from '../../../lib/regret.js';
import { bedrockRegret } from '../../../lib/bedrockRegret.js';

export async function POST(request) {
  try {
    const { phrase, items } = await request.json();
    const nowIso = new Date().toISOString();

    const result = bedrockConfigured()
      ? await bedrockRegret(phrase, items, nowIso)
      : localRegret(phrase, items);

    // Guard rails: only surface a suggestion that is in the catalog and not
    // already in the cart. Anything off-spec collapses to suggest:false.
    if (result && result.suggest && result.item) {
      const product = catalogById(result.item.id);
      const inCart = new Set((items || []).map((i) => i.id));
      if (product && !inCart.has(product.id)) {
        return NextResponse.json({
          suggest: true,
          item: {
            id: product.id,
            name: product.name,
            price: product.price,
            nudge: result.item.nudge || `add ${product.name}?`
          },
          engine: result.engine
        });
      }
    }

    return NextResponse.json({ suggest: false, item: null, engine: result?.engine });
  } catch (err) {
    // Silent feature: never surface an error. Just suggest nothing.
    return NextResponse.json({ suggest: false, item: null, engine: 'error' });
  }
}
