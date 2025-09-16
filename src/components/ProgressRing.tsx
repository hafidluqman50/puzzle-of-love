import React from 'react';

export default function ProgressRing({ value, total }: { value: number; total: number }) {
  const pct = Math.round((value / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-14 h-14">
        <svg viewBox="0 0 36 36" className="w-full h-full">
          <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3.8" />
          <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeWidth="3.8" strokeDasharray={`${pct}, 100`} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-sm font-semibold">{pct}%</div>
      </div>
      <span className="text-sm opacity-80">{value}/{total} shards</span>
    </div>
  );
}