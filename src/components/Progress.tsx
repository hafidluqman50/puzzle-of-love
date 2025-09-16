import React from 'react';
export default function Progress({ claimed, placed, total = 100 }: { claimed: number; placed: number; total?: number; }) {
  const pctClaim = Math.round((claimed / total) * 100);
  const pctPlace = Math.round((placed / total) * 100);
  return (
    <div className="space-y-2 max-w-md">
      <div className="text-sm opacity-80">Claimed: {claimed}/{total} ({pctClaim}%)</div>
      <div className="w-full h-2 bg-white/10 rounded">
        <div className="h-full bg-rose-500" style={{ width: `${pctClaim}%` }} />
      </div>
      <div className="text-sm opacity-80">On Board: {placed}/{total} ({pctPlace}%)</div>
      <div className="w-full h-2 bg-white/10 rounded">
        <div className="h-full bg-cyan-400" style={{ width: `${pctPlace}%` }} />
      </div>
    </div>
  );
}