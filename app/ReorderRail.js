'use client';

import { useEffect, useState } from 'react';

const card = {
  padding: 14, borderRadius: 12, background: '#161a22', border: '1px solid #2a2f3a'
};
const addBtn = {
  padding: '8px 14px', borderRadius: 8, border: 'none',
  background: '#febd69', color: '#111', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap'
};

export default function ReorderRail() {
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch('/api/reorder');
    setData(await res.json());
  }

  async function send(action, productId, householdId) {
    setBusy(true);
    try {
      const res = await fetch('/api/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, productId, householdId })
      });
      setData(await res.json());
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { load(); }, []);

  if (!data) return null;

  return (
    <section style={{ marginTop: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2 style={{ fontSize: 18, margin: 0 }}>Reorder essentials</h2>
        <span style={{ fontSize: 12, color: '#9aa0a6' }}>
          cohort: <strong style={{ color: '#febd69' }}>{data.cohortLabel}</strong>
          {' '}
          <button
            onClick={() => send('reset')}
            style={{ marginLeft: 8, fontSize: 11, background: 'none', border: '1px solid #2a2f3a', color: '#5f6368', borderRadius: 6, cursor: 'pointer', padding: '2px 6px' }}
          >
            reset
          </button>
        </span>
      </div>

      {data.personas && (
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {data.personas.map((p) => {
            const active = p.id === data.householdId;
            return (
              <button
                key={p.id}
                onClick={() => send('switch', null, p.id)}
                disabled={busy}
                style={{
                  fontSize: 13, padding: '6px 14px', borderRadius: 20, cursor: 'pointer',
                  border: active ? '1px solid #febd69' : '1px solid #2a2f3a',
                  background: active ? '#2a2410' : '#161a22',
                  color: active ? '#febd69' : '#9aa0a6', fontWeight: active ? 700 : 400
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}

      {data.dueNow.length > 0 && (
        <>
          <p style={{ color: '#9aa0a6', fontSize: 13, margin: '10px 0 8px' }}>Due now — you buy these on a schedule</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {data.dueNow.map((item) => (
              <div key={item.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {item.name}{' '}
                    {item.overdue && <span style={{ fontSize: 11, color: '#f87171' }}>overdue</span>}
                  </div>
                  <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 2 }}>{item.reason}</div>
                </div>
                <button style={addBtn} disabled={busy} onClick={() => send('reorder', item.id)}>
                  Reorder &#8377;{item.price}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {data.suggestions.length > 0 && (
        <>
          <p style={{ color: '#9aa0a6', fontSize: 13, margin: '18px 0 8px' }}>People like you also reorder</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {data.suggestions.map((item) => (
              <div key={item.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 2 }}>{item.reason}</div>
                </div>
                <button style={addBtn} disabled={busy} onClick={() => send('accept', item.id)}>
                  Add &#8377;{item.price}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <div style={{ marginTop: 12, fontSize: 12, color: '#5f6368' }}>
        Adding an item updates your cohort and refreshes suggestions — a live feedback loop.
      </div>
    </section>
  );
}
