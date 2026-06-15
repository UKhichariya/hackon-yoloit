'use client';

import { useState, useEffect } from 'react';
import ReorderRail from './ReorderRail.js';

const EXAMPLES = [
  'kid fever night no medicine',
  'friends coming over in 20 mins',
  'power cut and phone dying',
  'rough hangover this morning'
];

export default function Home() {
  const [phrase, setPhrase] = useState('');
  const [lastPhrase, setLastPhrase] = useState('');
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState(null);
  const [panic, setPanic] = useState(null);
  const [regret, setRegret] = useState(null);
  const [elapsed, setElapsed] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  async function getCart(text) {
    const q = (text ?? phrase).trim();
    if (!q) return;
    setLoading(true);
    setCart(null);
    setPanic(null);
    setRegret(null);
    setConfirmed(false);
    setLastPhrase(q);
    const t0 = performance.now();

    // Urgency classification runs in PARALLEL with the cart call so it never
    // delays the cart. It updates the badge as soon as it resolves.
    fetch('/api/panic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phrase: q })
    })
      .then((r) => r.json())
      .then(setPanic)
      .catch(() => setPanic(null));

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phrase: q })
      });
      const data = await res.json();
      setCart(data);
      setElapsed(((performance.now() - t0) / 1000).toFixed(1));
    } finally {
      setLoading(false);
    }
  }

  // Cart Regret Prevention: fires AFTER the cart has rendered (never blocks it).
  // Silent — on any failure it simply shows nothing. Guards against stale
  // responses landing on a newer cart by capturing the phrase at fire time.
  useEffect(() => {
    if (!cart || !cart.items || cart.items.length === 0) return;
    const firedFor = lastPhrase;
    let cancelled = false;
    fetch('/api/regret', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phrase: firedFor, items: cart.items })
    })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data && data.suggest && data.item) setRegret(data);
        else setRegret(null);
      })
      .catch(() => {});
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart]);

  function addRegretItem() {
    if (!regret || !regret.item || !cart) return;
    if (cart.items.some((i) => i.id === regret.item.id)) { setRegret(null); return; }
    const added = { id: regret.item.id, name: regret.item.name, price: regret.item.price, reason: 'You almost forgot this' };
    setCart({ ...cart, items: [...cart.items, added], total: (cart.total || 0) + (regret.item.price || 0) });
    setRegret(null);
  }

  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: '48px 20px' }}>
      <h1 style={{ fontSize: 34, marginBottom: 4 }}>3-Second Cart</h1>
      <p style={{ color: '#9aa0a6', marginTop: 0 }}>
        Amazon Now &middot; Tell us what you need. No search, no browsing.
      </p>

      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <input
          value={phrase}
          onChange={(e) => setPhrase(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && getCart()}
          placeholder="e.g. kid fever night no medicine"
          style={{
            flex: 1, padding: '14px 16px', fontSize: 16, borderRadius: 10,
            border: '1px solid #2a2f3a', background: '#161a22', color: '#e8eaed'
          }}
        />
        <button
          onClick={() => getCart()}
          disabled={loading}
          style={{
            padding: '14px 22px', fontSize: 16, fontWeight: 600, borderRadius: 10,
            border: 'none', background: '#febd69', color: '#111', cursor: 'pointer'
          }}
        >
          {loading ? 'Thinking...' : 'Get cart'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => { setPhrase(ex); getCart(ex); }}
            style={{
              fontSize: 13, padding: '6px 12px', borderRadius: 20, cursor: 'pointer',
              border: '1px solid #2a2f3a', background: '#161a22', color: '#9aa0a6'
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      <ReorderRail />

      {cart && (
        <section style={{ marginTop: 32 }}>
          <div className={panic && panic.urgency_mode ? 'urgency-pulse' : undefined}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: 18, margin: 0 }}>{cart.interpreted_need}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {panic && panic.urgency_label && (
                <span
                  className={
                    'urgency-badge ' +
                    (panic.urgency_label === 'Emergency Mode'
                      ? 'urgency-emergency'
                      : panic.urgency_label === 'Urgent'
                      ? 'urgency-urgent'
                      : 'urgency-express')
                  }
                >
                  {panic.urgency_label === 'Emergency Mode' ? '\uD83D\uDEA8' : panic.urgency_label === 'Urgent' ? '\u26A1' : '\uD83D\uDE9A'}
                  {' '}{panic.urgency_label}
                </span>
              )}
              {elapsed && (
                <span style={{ color: '#34d399', fontSize: 13 }}>Assembled in {elapsed}s</span>
              )}
            </div>
          </div>

          {panic && (
            <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 6 }}>
              Estimated delivery: <strong style={{ color: '#e8eaed' }}>{panic.estimated_delivery_minutes} min</strong>
            </div>
          )}

          {cart.items.length === 0 && (
            <p style={{ color: '#9aa0a6' }}>Couldn&apos;t match that to the catalog. Try rephrasing.</p>
          )}

          <div className="fade-up" style={{ marginTop: 16, display: 'grid', gap: 10 }}>
            {cart.items.map((item) => (
              <div key={item.id} style={{
                display: 'flex', justifyContent: 'space-between', gap: 12,
                padding: 14, borderRadius: 12, background: '#161a22', border: '1px solid #2a2f3a'
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 2 }}>{item.reason}</div>
                </div>
                <div style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>&#8377;{item.price}</div>
              </div>
            ))}
          </div>

          {cart.items.length > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 18, fontWeight: 700 }}>
              <span>Total</span>
              <span>&#8377;{cart.total}</span>
            </div>
          )}

          {regret && regret.suggest && regret.item && (
            <div className="fade-up" style={{
              marginTop: 14, padding: 14, borderRadius: 12,
              background: '#10221c', border: '1px dashed #1f6f57',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12
            }}>
              <div>
                <div style={{ fontSize: 12, color: '#34d399', fontWeight: 700, marginBottom: 2 }}>Wait — one more thing</div>
                <div style={{ fontWeight: 600 }}>{regret.item.name}</div>
                <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 2 }}>{regret.item.nudge}</div>
              </div>
              <button
                onClick={addRegretItem}
                style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#34d399', color: '#062a1d', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                + Add &#8377;{regret.item.price}
              </button>
            </div>
          )}

          {cart.clarifying_question && !confirmed && (
            <div style={{
              marginTop: 16, padding: 14, borderRadius: 12,
              background: '#231d10', border: '1px solid #5c4a1a', color: '#febd69'
            }}>
              <strong>Quick check:</strong> {cart.clarifying_question}
              <div style={{ marginTop: 10 }}>
                <button
                  onClick={() => setConfirmed(true)}
                  style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#febd69', color: '#111', fontWeight: 600, cursor: 'pointer' }}
                >
                  Confirm &amp; continue
                </button>
              </div>
            </div>
          )}

          {cart.items.length > 0 && (!cart.clarifying_question || confirmed) && (
            <button
              style={{
                marginTop: 18, width: '100%', padding: 16, fontSize: 16, fontWeight: 700,
                borderRadius: 12, border: 'none', background: '#34d399', color: '#062a1d', cursor: 'pointer'
              }}
            >
              Checkout &middot; &#8377;{cart.total}
            </button>
          )}

          <div style={{ marginTop: 14, fontSize: 12, color: '#5f6368' }}>
            engine: {cart.engine}{panic ? ` · urgency: ${panic.panic_score}/10 (${panic.engine})` : ''}
          </div>
          </div>
        </section>
      )}
    </main>
  );
}
