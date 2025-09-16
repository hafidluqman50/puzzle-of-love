// web/src/lib/api.ts
const BASE = import.meta.env.VITE_API_URL || 'https://puzzle-of-love-be.fly.dev';

export async function getState() {
  const r = await fetch(`${BASE}/api/state`);
  if (!r.ok) throw new Error('state failed');
  return r.json();
}

export async function claim() {
  const r = await fetch(`${BASE}/api/claim`, { method: 'POST' });
  if (!r.ok) return { error: await r.json() };
  return r.json();
}

export async function placePiece(pieceIndex: number, cell: number) {
  const r = await fetch(`${BASE}/api/place`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pieceIndex, cell })
  });
  if (!r.ok) throw new Error('place failed');
  return r.json();
}