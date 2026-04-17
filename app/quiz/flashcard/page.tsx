"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useProgress } from "@/lib/store";
import { buildChoices, buildQuizPool } from "@/lib/quiz";
import { allKana } from "@/lib/data";
import type { Kana } from "@/lib/types";
import { ProgressBar, Summary, groupLabel } from "@/components/QuizShared";

function FlashcardInner() {
  const { progress, ready, recordAnswer } = useProgress();
  const params = useSearchParams();
  const groupParam = params.get("group");
  const group = groupParam === "hiragana" || groupParam === "katakana" ? groupParam : "both";

  const [queue, setQueue] = useState<Kana[]>([]);
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<Kana[]>([]);
  const [answered, setAnswered] = useState<{ id: string; correct: boolean } | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (!ready) return;
    setQueue(buildQuizPool(progress, { group }));
    setIndex(0);
    setSession({ correct: 0, total: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, group]);

  const current = queue[index];

  useEffect(() => {
    if (!current) return;
    const source = allKana.filter((k) => (group === "both" ? true : k.group === group));
    setChoices(buildChoices(current, source, 4));
    setAnswered(null);
  }, [current, group]);

  const pick = (choice: Kana) => {
    if (answered || !current) return;
    const correct = choice.romaji === current.romaji;
    recordAnswer(current.id, correct);
    setAnswered({ id: choice.id, correct });
    setSession((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setTimeout(() => {
      if (index + 1 >= queue.length) {
        setIndex(queue.length);
      } else {
        setIndex((i) => i + 1);
      }
    }, 900);
  };

  if (!ready) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>;
  if (queue.length === 0) return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-muted">Sem itens pra revisar agora. Bom trabalho!</p>
      <Link href="/learn" className="mt-4 inline-block text-accent">Ir pro alfabeto →</Link>
    </div>
  );

  if (index >= queue.length) {
    return <Summary session={session} groupLabel={groupLabel(group)} href="/quiz/flashcard" group={group} />;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <ProgressBar current={index} total={queue.length} label={groupLabel(group)} />

      <div className="mt-8 rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <span className="kana-hero block text-[10rem] leading-none text-ink animate-pop">{current.char}</span>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {choices.map((c) => {
          const isCorrect = answered && c.romaji === current.romaji;
          const isWrong = answered?.id === c.id && !answered.correct;
          return (
            <button
              key={c.id}
              onClick={() => pick(c)}
              disabled={!!answered}
              className={`rounded-2xl border-2 p-5 text-xl font-semibold transition ${
                isCorrect
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950"
                  : isWrong
                  ? "border-rose-500 bg-rose-50 text-rose-700 animate-shake dark:bg-rose-950"
                  : "border-border bg-card hover:border-accent hover:bg-accent-soft"
              } disabled:cursor-not-allowed`}
            >
              {c.romaji}
            </button>
          );
        })}
      </div>

      {answered && !answered.correct && (
        <p className="mt-4 text-center text-sm text-muted">
          <strong className="text-ink">{current.char}</strong> = <strong className="text-accent">{current.romaji}</strong>
          {" — "}
          {current.mnemonic}
        </p>
      )}

      <div className="mt-6 text-center text-xs text-muted">
        Acertos: {session.correct} / {session.total}
      </div>
    </div>
  );
}

export default function FlashcardPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>}>
      <FlashcardInner />
    </Suspense>
  );
}
