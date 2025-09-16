import React, { useEffect, useState } from 'react';

export default function Confetti({ trigger }: { trigger: any }) {
  const [bursts, setBursts] = useState<number[]>([]);
  useEffect(() => {
    if (trigger) {
      setBursts(b => [...b, Date.now()]);
      const t = setTimeout(() => setBursts(b => b.slice(1)), 1500);
      return () => clearTimeout(t);
    }
  }, [trigger]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {bursts.map((k) => (
        <div key={k} className="absolute inset-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="absolute text-2xl animate-[fall_1.5s_ease-in_forwards]" style={{ left: `${Math.random() * 100}%`, top: `-10%`, rotate: `${Math.random() * 360}deg` }}>❤️</span>
          ))}
        </div>
      ))}
      <style>{`@keyframes fall { to { transform: translateY(120vh) rotate(720deg); opacity: 0; } }`}</style>
    </div>
  );
}