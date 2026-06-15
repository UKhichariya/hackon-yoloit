import { NextResponse } from 'next/server';
import { bedrockConfigured } from '../../../lib/bedrock.js';
import { CATALOG } from '../../../data/catalog.js';
import { PERSONAS } from '../../../data/orders.js';

// Simple readiness probe — handy for the demo and for CI smoke checks.
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    engine: bedrockConfigured() ? 'bedrock' : 'local-fallback',
    catalogItems: CATALOG.length,
    personas: PERSONAS.map((p) => p.id)
  });
}
