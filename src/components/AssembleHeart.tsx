import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { placePiece } from "../lib/api";

// Grid 12x12 dengan heart shape yang proper - tepat 100 pieces
// Grid 12x12 dengan heart shape yang proper - tepat 100 pieces
// 12x12, tepat 100 sel true, dengan notch di atas biar benar2 heart-shaped
const HEART_MASK: boolean[][] = [
  // r0: 6 (lobe kiri 2..4, lobe kanan 7..9)
  [false, false, true, true, true, false, false, true, true, true, false, false],
  // r1: 8 (lobe kiri 1..4, lobe kanan 7..10)
  [false, true, true, true, true, false, false, true, true, true, true, false],
  // r2: 10 (lobe kiri 0..4, lobe kanan 7..11)
  [true, true, true, true, true, false, false, true, true, true, true, true],
  // r3: 12 (penuh)
  [true, true, true, true, true, true, true, true, true, true, true, true],
  // r4: 12 (penuh)
  [true, true, true, true, true, true, true, true, true, true, true, true],
  // r5: 12 (penuh)
  [true, true, true, true, true, true, true, true, true, true, true, true],
  // r6: 12 (penuh)
  [true, true, true, true, true, true, true, true, true, true, true, true],
  // r7: 10 (1..10)
  [false, true, true, true, true, true, true, true, true, true, true, false],
  // r8: 8 (2..9)
  [false, false, true, true, true, true, true, true, true, true, false, false],
  // r9: 6 (3..8)
  [false, false, false, true, true, true, true, true, true, false, false, false],
  // r10: 4 (4..7)
  [false, false, false, false, true, true, true, true, false, false, false, false],
  // r11: 0
  [false, false, false, false, false, false, false, false, false, false, false, false],
]; // total TRUE = 100



type Placement = Record<number, number>; // cell -> piece

// Komponen Confetti
function Confetti({ trigger }: { trigger: any }) {
  const [bursts, setBursts] = useState<number[]>([]);
  useEffect(() => {
    if (trigger) {
      setBursts(b => [...b, Date.now()]);
      const t = setTimeout(() => setBursts(b => b.slice(1)), 1500);
      return () => clearTimeout(t);
    }
  }, [trigger]);
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {bursts.map((k) => (
        <div key={k} className="absolute inset-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-[fall_1.5s_ease-in_forwards]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                rotate: `${Math.random() * 360}deg`
              }}
            >
              ❤️
            </span>
          ))}
        </div>
      ))}
      <style>{`@keyframes fall { to { transform: translateY(120vh) rotate(720deg); opacity: 0; } }`}</style>
    </div>
  );
}

export default function AssembleHeart({
  owned,
  placementsFromServer,
  onPlaced,
}: {
  owned: number[];
  placementsFromServer: { pieceIndex: number; cell: number }[];
  onPlaced: (piece: number, cell: number) => void;
}) {
  const [board, setBoard] = useState<Placement>({});
  const [showIndex, setShowIndex] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState<number>(0);

  useEffect(() => {
    const p: Placement = {};
    placementsFromServer.forEach(({ pieceIndex, cell }) => {
      p[cell] = pieceIndex;
    });
    setBoard(p);
  }, [JSON.stringify(placementsFromServer)]);

  const inBoard = new Set(Object.values(board));
  const bag = useMemo(
    () => owned.filter((i) => !inBoard.has(i)),
    [owned, board],
  );

  // Hitung pieces di grid (dalam area heart)
  const piecesInGrid = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 144; i++) { // 12x12 = 144 cells
      const r = Math.floor(i / 12);
      const c = i % 12;
      const inHeart = HEART_MASK[r]?.[c] ?? false;
      if (inHeart && board[i] !== undefined) {
        count++;
      }
    }
    return count;
  }, [board]);

  // Trigger confetti ketika semua heart terisi
  const totalHeartCells = useMemo(() => {
    return HEART_MASK.flat().filter(Boolean).length;
  }, []);

  useEffect(() => {
    if (piecesInGrid === totalHeartCells && piecesInGrid > 0) {
      setConfettiTrigger(Date.now());
    }
  }, [piecesInGrid, totalHeartCells]);

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, piece: number) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(piece));
  };

  const onDropCell = async (
    e: React.DragEvent<HTMLDivElement>,
    cell: number,
  ) => {
    e.preventDefault();
    const piece = Number(e.dataTransfer.getData("text/plain"));
    if (Number.isNaN(piece)) return;
    console.log("DnD → place", { piece, cell }); // ⬅ DEBUG: log drop
    const resp = await placePiece(piece, cell);
    console.log("place resp", resp);
    setBoard((prev) => {
      const copy = { ...prev };
      for (const [c, p] of Object.entries(copy))
        if (p === piece) delete copy[Number(c)];
      delete copy[cell];
      copy[cell] = piece;
      return copy;
    });
    onPlaced(piece, cell);
  };

  return (
    <>
      <Confetti trigger={confettiTrigger} />
      <div className="flex flex-col lg:flex-row gap-6 w-full lg:items-start items-center">
        {/* Grid 12x12 untuk heart shape yang lebih proper */}
        <div className="grid grid-cols-12 w-full max-w-[94vw] sm:max-w-[640px] md:max-w-[720px] lg:max-w-[820px] xl:max-w-[900px] gap-[3px] sm:gap-[4px] md:gap-[6px] lg:gap-2">
          {Array.from({ length: 144 }).map((_, idx) => {
            const r = Math.floor(idx / 12),
              c = idx % 12;
            const inHeart = HEART_MASK[r]?.[c] ?? false;
            const pieceHere = board[idx];
            // Skip rendering cells yang bukan bagian heart
            if (!inHeart) {
              return <div key={idx} className="aspect-square border-dashed border-white/5 rounded-md" />;
            }

            return (
              <div
                key={idx}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDrop={(e) => onDropCell(e, idx)}
                className="aspect-square rounded-md border relative overflow-hidden bg-rose-500/10 border-rose-300/30"
              >
                {showIndex && (
                  <span className="absolute top-0.5 left-1 text-[10px] opacity-60 select-none">
                    {idx}
                  </span>
                )}
                {typeof pieceHere === "number" && (
                  <div
                    draggable
                    onDragStart={(e) => onDragStart(e, pieceHere)}
                    className="absolute inset-0 bg-rose-500 cursor-grab active:cursor-grabbing shadow-lg shadow-rose-500/30"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Sidebar */}
        <div className="w-full lg:w-64 lg:sticky lg:top-4 lg:self-start">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-center lg:text-left">
                Kantong Shard ({bag.length})
              </h3>
              <div className="text-xs opacity-70">
                {piecesInGrid}/{totalHeartCells} ❤️
              </div>
            </div>

            <div className="flex flex-wrap gap-2 min-h-[112px] max-h-[60vh] lg:max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {bag.map((idx) => (
                <div
                  key={idx}
                  draggable
                  onDragStart={(e) => onDragStart(e, idx)}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-md bg-rose-500 grid place-items-center cursor-grab active:cursor-grabbing select-none flex-shrink-0 hover:bg-rose-400 transition-colors"
                >
                  {showIndex && (
                    <span className="text-[10px] opacity-80">{idx}</span>
                  )}
                </div>
              ))}
              {bag.length === 0 && (
                <div className="text-sm opacity-70 w-full text-center py-8">
                  Semua shard sudah di papan ✨
                </div>
              )}
            </div>

            {/* Progress bar */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-rose-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(piecesInGrid / totalHeartCells) * 100}%` }}
                />
              </div>
              <div className="text-xs text-center mt-1 opacity-70">
                Progress: {Math.round((piecesInGrid / totalHeartCells) * 100)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}