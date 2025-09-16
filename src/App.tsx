import React, { useEffect, useState } from "react";
import AssembleHeart from "./components/AssembleHeart";
import Progress from "./components/Progress";
import { claim, getState } from "./lib/api";

export default function App() {
  const [owned, setOwned] = useState<number[]>([]);
  const [placements, setPlacements] = useState<
    { pieceIndex: number; cell: number }[]
  >([]);
  const [assembleMode, setAssembleMode] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      const st = await getState();
      setOwned(st.owned || []);
      setPlacements(st.placements || []);
    })();
  }, []);

  const onClaim = async () => {
    const res: any = await claim();
    if (res?.error?.error === "too_soon") {
      setMsg("Belum waktunya. Datang lagi nanti ✨");
      return;
    }
    if (res?.done) {
      setMsg("100/100 — Hati sudah utuh! 💙");
      return;
    }
    if (typeof res?.piece === "number") {
      setOwned((o) => [...o, res.piece]);
      setMsg(res.message || "Dapet secuil lagi!");
    }
  };
  const onPlaced = (piece: number, cell: number) => {
    setPlacements((ps) => {
      const filtered = ps.filter(
        (p) => p.cell !== cell && p.pieceIndex !== piece,
      );
      return [...filtered, { pieceIndex: piece, cell }];
    });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-6xl space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold">Secuil Hati Darimu</h1>
        <Progress
          claimed={owned.length}
          placed={placements.length}
          total={100}
        />
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onClaim}
            className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600"
          >
            Berikan Secuil Hatimu Hari Ini
          </button>
          <button
            onClick={() => setAssembleMode((v) => !v)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10"
          >
            {assembleMode ? "Lihat Grid" : "Assemble Mode"}
          </button>
        </div>
        {msg && (
          <div className="rounded-xl bg-white/10 border border-white/10 p-3 text-sm max-w-prose">
            {msg}
          </div>
        )}
        {/*<div className="justify-self-center">*/}
        {assembleMode ? (
          <AssembleHeart
            owned={owned}
            placementsFromServer={placements}
            onPlaced={onPlaced}
          />
        ) : (
          <div className="text-center text-sm opacity-70">
            Kumpulkan semua shard lalu susun hatinya 💙
          </div>
        )}
        {/*</div>*/}
      </div>
    </div>
  );
}
