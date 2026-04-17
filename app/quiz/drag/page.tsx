"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useProgress } from "@/lib/store";
import { buildQuizPool, shuffle } from "@/lib/quiz";
import { parseQuizParams } from "@/lib/quiz-params";
import type { Kana } from "@/lib/types";
import { groupLabel } from "@/components/QuizShared";

function DragInner() {
  const { progress, ready, recordAnswer } = useProgress();
  const params = useSearchParams();
  const options = parseQuizParams(new URLSearchParams(params.toString()));
  const group = options.group ?? "both";
  const optKey = `${group}|${(options.columns ?? []).join(",")}`;

  const [round, setRound] = useState(0);
  const [batch, setBatch] = useState<Kana[]>([]);
  const [kanaOrder, setKanaOrder] = useState<Kana[]>([]);
  const [romajiOrder, setRomajiOrder] = useState<Kana[]>([]);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [session, setSession] = useState({ correct: 0, total: 0 });
  const ROUND_SIZE = 6;

  useEffect(() => {
    if (!ready) return;
    newRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, optKey, round]);

  const newRound = () => {
    const pool = buildQuizPool(progress, { ...options, size: ROUND_SIZE });
    setBatch(pool);
    setKanaOrder(shuffle(pool));
    setRomajiOrder(shuffle(pool));
    setPlacements({});
    setFinished(false);
  };

  const onDragStart = (e: React.DragEvent, kanaId: string) => {
    setDragging(kanaId);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (e: React.DragEvent, romajiSlot: string) => {
    e.preventDefault();
    if (!dragging) return;
    setPlacements((p) => {
      const next = { ...p };
      for (const [k, v] of Object.entries(next)) if (v === romajiSlot) delete next[k];
      next[dragging] = romajiSlot;
      return next;
    });
    setDragging(null);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const check = () => {
    let correctCount = 0;
    for (const k of batch) {
      const placedRomaji = placements[k.id];
      const isCorrect = placedRomaji === k.id;
      recordAnswer(k.id, isCorrect);
      if (isCorrect) correctCount++;
    }
    setSession((s) => ({ correct: s.correct + correctCount, total: s.total + batch.length }));
    setFinished(true);
  };

  if (!ready) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>;
  if (batch.length === 0) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Sem kana pra praticar agora.</div>;

  const allPlaced = Object.keys(placements).length === batch.length;

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mb-6 flex items-center justify-between text-sm text-muted">
        <Link href="/quiz" className="hover:text-accent">← Modos</Link>
        <span>{groupLabel(group)} · Rodada {round + 1}</span>
      </div>

      <p className="mb-6 text-center text-sm text-muted">
        Arraste cada <strong className="text-ink">kana</strong> até o <strong className="text-ink">romaji</strong> correspondente.
      </p>

      <div className="mb-8 grid grid-cols-3 gap-3 md:grid-cols-6">
        {kanaOrder.map((k) => {
          const placed = !!placements[k.id];
          const colorClass = k.group === "hiragana"
            ? "bg-rose-100 dark:bg-rose-950 text-rose-900 dark:text-rose-100"
            : "bg-sky-100 dark:bg-sky-950 text-sky-900 dark:text-sky-100";
          return (
            <div
              key={k.id}
              draggable={!finished && !placed}
              onDragStart={(e) => onDragStart(e, k.id)}
              className={`aspect-square rounded-2xl border-2 border-border flex items-center justify-center cursor-grab active:cursor-grabbing ${
                placed ? "opacity-30" : colorClass
              }`}
            >
              <span className="kana-hero text-4xl">{k.char}</span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {romajiOrder.map((k) => {
          const assignedKanaId = Object.entries(placements).find(([, v]) => v === k.id)?.[0];
          const assigned = assignedKanaId ? batch.find((b) => b.id === assignedKanaId) : null;
          const isCorrect = finished && assigned?.id === k.id;
          const isWrong = finished && assigned && assigned.id !== k.id;
          return (
            <div
              key={k.id}
              onDrop={(e) => onDrop(e, k.id)}
              onDragOver={onDragOver}
              className={`aspect-square rounded-2xl border-2 border-dashed p-2 flex flex-col items-center justify-center text-center transition ${
                isCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950" : isWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-950" : "border-border bg-card"
              }`}
            >
              <span className="text-xs font-semibold text-muted">{k.romaji}</span>
              {assigned && <span className="kana-hero mt-1 text-2xl">{assigned.char}</span>}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        {!finished ? (
          <button
            onClick={check}
            disabled={!allPlaced}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow disabled:cursor-not-allowed disabled:opacity-40"
          >
            Verificar
          </button>
        ) : (
          <button
            onClick={() => setRound((r) => r + 1)}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow hover:brightness-110"
          >
            Próxima rodada →
          </button>
        )}
      </div>

      <div className="mt-4 text-center text-xs text-muted">
        Acertos totais: {session.correct} / {session.total}
      </div>
    </div>
  );
}

export default function DragPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>}>
      <DragInner />
    </Suspense>
  );
}

