import { CATALOG, catalogById } from '../data/catalog.js';
import { HOUSEHOLDS, TODAY } from '../data/orders.js';

const DAY = 24 * 60 * 60 * 1000;

function daysBetween(aIso, bIso) {
  return Math.round((new Date(bIso).getTime() - new Date(aIso).getTime()) / DAY);
}

// Chronological sort by actual timestamp (robust, not lexicographic).
function sortDates(dates) {
  return [...dates].sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
}

// Average gap (cadence) between consecutive purchase dates of one product.
function averageInterval(dates) {
  if (!dates || dates.length < 2) return null;
  const sorted = sortDates(dates);
  let total = 0;
  for (let i = 1; i < sorted.length; i++) total += daysBetween(sorted[i - 1], sorted[i]);
  return total / (sorted.length - 1);
}

// Items the household buys on a cadence and are due (or overdue) to reorder now.
export function dueNow(household) {
  const out = [];
  for (const p of household.purchases) {
    const interval = averageInterval(p.dates);
    if (!interval) continue;
    const last = sortDates(p.dates).at(-1);
    const sinceLast = daysBetween(last, TODAY);
    const product = catalogById(p.productId);
    if (!product) continue;
    // Due if we're at or past the typical interval (small grace window).
    if (sinceLast >= interval - 1) {
      out.push({
        ...product,
        everyDays: Math.round(interval),
        sinceLast,
        overdue: sinceLast > interval,
        reason: `You reorder this every ~${Math.round(interval)} days · last bought ${sinceLast} days ago`
      });
    }
  }
  return out.sort((a, b) => b.sinceLast - a.sinceLast);
}

// Binary purchase vector across the catalog for cosine similarity.
function purchaseVector(household) {
  const set = new Set(household.purchases.map((p) => p.productId));
  return CATALOG.map((p) => (set.has(p.id) ? 1 : 0));
}

function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
}

// Group the household with its nearest cohort and suggest products that are
// popular in that cohort but the household hasn't bought yet.
export function cohortSuggestions(me, pool, k = 3) {
  const meVec = purchaseVector(me);
  const ranked = pool
    .map((h) => ({ h, sim: cosine(meVec, purchaseVector(h)) }))
    .sort((a, b) => b.sim - a.sim);

  const neighbours = ranked.slice(0, k).filter((r) => r.sim > 0);
  const cohortLabel = neighbours[0]?.h.label || 'New shopper';

  const owned = new Set(me.purchases.map((p) => p.productId));
  const counts = new Map();
  for (const { h } of neighbours) {
    for (const p of h.purchases) {
      if (owned.has(p.productId)) continue;
      counts.set(p.productId, (counts.get(p.productId) || 0) + 1);
    }
  }

  const suggestions = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([id, freq]) => {
      const product = catalogById(id);
      return product && {
        ...product,
        reason: `Popular with ${cohortLabel.toLowerCase()} households like yours (${freq} of your nearest cohort buy it)`
      };
    })
    .filter(Boolean);

  return { cohortLabel, neighbours: neighbours.map((n) => ({ label: n.h.label, sim: +n.sim.toFixed(2) })), suggestions };
}

export function buildReorder(me = HOUSEHOLDS[0]) {
  const pool = HOUSEHOLDS.filter((h) => h.id !== me.id);
  return { householdId: me.id, dueNow: dueNow(me), ...cohortSuggestions(me, pool) };
}
