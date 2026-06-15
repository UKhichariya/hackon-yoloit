import { CATALOG } from '../data/catalog.js';

// Local, deterministic engine used when Bedrock credentials are not configured.
// GENERIC token matcher: scores every product by how well the user's words
// overlap its name + category + tags + keywords. This lets ARBITRARY phrases
// (not just baked-in ones) still produce a sensible cart offline.

const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'of', 'for', 'to', 'in', 'on', 'at', 'is', 'are',
  'i', 'we', 'my', 'me', 'need', 'want', 'get', 'some', 'please', 'with', 'no',
  'have', 'has', 'it', 'this', 'that', 'now', 'just', 'really', 'very', 'got',
  'out', 'do', 'dont', "don't", 'cant', "can't", 'am', 'im', "i'm", 'help'
]);

// Crude singularizer so "diapers" matches "diaper", "eggs" -> "egg", etc.
function normalize(token) {
  let t = token.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (t.length > 3 && t.endsWith('s')) t = t.slice(0, -1);
  return t;
}

function tokenize(text) {
  return (text || '')
    .split(/\s+/)
    .map(normalize)
    .filter((t) => t && t.length > 1 && !STOPWORDS.has(t));
}

// Build a normalized term set for a product across all its searchable fields.
function productTerms(p) {
  const raw = [p.name, p.category, ...(p.tags || []), ...(p.keywords || [])]
    .join(' ')
    .split(/\s+/);
  return new Set(raw.map(normalize).filter(Boolean));
}

export function localCart(userPhrase) {
  const tokens = tokenize(userPhrase);
  const tokenSet = new Set(tokens);

  const scored = CATALOG.map((p) => {
    const terms = productTerms(p);
    let score = 0;
    for (const tok of tokenSet) {
      if (terms.has(tok)) score += 2;                 // exact term hit
      else {
        // partial: token is a substring of a product term or vice versa
        for (const term of terms) {
          if (term.length > 3 && tok.length > 3 && (term.includes(tok) || tok.includes(term))) {
            score += 1;
            break;
          }
        }
      }
    }
    return { p, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const items = scored.map(({ p }) => ({ id: p.id, name: p.name, reason: p.note }));

  // Id-independent clarifying question: if a child is mentioned alongside any
  // pharmacy item, flag pediatric dosage.
  const text = (userPhrase || '').toLowerCase();
  const mentionsKid = /\b(kid|child|baby|infant|son|daughter|toddler)\b/.test(text);
  const hasMedicine = scored.some(({ p }) => p.category === 'pharmacy');
  const clarifying_question = mentionsKid && hasMedicine
    ? 'How old is the child? Pediatric dosage differs, so I may swap to a kid-safe option.'
    : null;

  return {
    interpreted_need: userPhrase ? `You need: ${userPhrase}` : 'No input provided',
    items,
    clarifying_question,
    engine: 'local-fallback'
  };
}
