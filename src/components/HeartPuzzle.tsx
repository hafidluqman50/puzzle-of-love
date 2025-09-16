import React from 'react';
import { HEART_MASK, INDEX_TO_RC } from '../lib/heartMask';

export default function HeartPuzzle({ owned }: { owned: number[] }) {
  return (
    <div className="grid grid-cols-10 gap-1 w-full max-w-[520px]">
      {Array.from({ length: 100 }).map((_, idx) => {
        const [r, c] = INDEX_TO_RC[idx];
        const inHeart = HEART_MASK[r]?.[c] ?? false;
        const have = owned.includes(idx);
        const base = inHeart ? 'bg-rose-500/20 border-rose-300/30' : 'bg-white/5 border-white/10';
        const active = have && inHeart ? 'bg-rose-500 shadow-lg shadow-rose-500/30 scale-[1.02]' : '';
        return (
          <div key={idx} className={`aspect-square rounded-md border transition-transform duration-200 ${base} ${active}`} />
        );
      })}
    </div>
  );
}