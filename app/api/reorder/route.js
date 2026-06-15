import { NextResponse } from 'next/server';
import { CATALOG } from '../../../data/catalog.js';
import { HOUSEHOLDS, PERSONAS, TODAY } from '../../../data/orders.js';
import { buildReorder } from '../../../lib/reorder.js';

function seed(id) {
  const base = HOUSEHOLDS.find((h) => h.id === id) || HOUSEHOLDS[0];
  return JSON.parse(JSON.stringify(base));
}

// In-memory copy of the current household so the feedback loop can mutate it
// during a demo session (added items shift the cohort + suggestions).
let me = seed(PERSONAS[0].id);

export async function GET() {
  return NextResponse.json({ ...buildReorder(me), personas: PERSONAS });
}

// Feedback loop: accepting a suggestion / reordering records the purchase,
// switching persona, or resetting the active household.
export async function POST(request) {
  const { action, productId, householdId } = await request.json();

  if (action === 'switch' && PERSONAS.some((p) => p.id === householdId)) {
    me = seed(householdId);
    return NextResponse.json({ ...buildReorder(me), personas: PERSONAS });
  }

  if (action === 'reset') {
    me = seed(me.id);
    return NextResponse.json({ ...buildReorder(me), personas: PERSONAS });
  }

  const valid = CATALOG.some((p) => p.id === productId);
  if ((action === 'accept' || action === 'reorder') && valid) {
    const existing = me.purchases.find((p) => p.productId === productId);
    if (existing) existing.dates.push(TODAY);
    else me.purchases.push({ productId, dates: [TODAY] });
  }

  return NextResponse.json({ ...buildReorder(me), personas: PERSONAS });
}
