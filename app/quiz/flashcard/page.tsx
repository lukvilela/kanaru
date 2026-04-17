"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useProgress } from "@/lib/store";
import { buildChoices, buildQuizPool } from "@/lib/quiz";
import { parseQuizParams } from "@/lib/quiz-params";
import { allKana } from "@/lib/data";
import type { Kana } from "@/lib/types";
import { ProgressBar, Summary, groupLabel } from "@/components/QuizShared";

function FlashcardInner() {
  const { progress, ready, recordAnswer } = useProgress();
  const params = useSearchParams();
  const options = parseQuizParams(new URLSearchParams(params.toString()));
  const group = options.group ?? "both";
  const reverse = params.get("rev") === "1";
  const optKey = `${group}|${(options.columns ?? []).join(",")}|${reverse}`;

  const [queue, setQueue] = useState<Kana[]>([]);
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<Kana[]>([]);
  const [answered, setAnswered] = useState<{ id: string; correct: boolean } | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (!ready) return;
    setQueue(buildQuizPool(progress, options));
    setIndex(0);
    setSession({ correct: 0, total: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, optKey]);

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

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (answered || !current || choices.length === 0) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= choices.length) {
        pick(choices[n - 1]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choices, answered, current]);

  if (!ready) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>;
  if (queue.length === 0) return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-muted">Sem itens pra revisar agora. Bom trabalho!</p>
      <Link href="/learn" className="mt-4 inline-block text-accent">Ir pro alfabeto →</Link>
    </div>
  );

  if (index >= queue.length) {
    return <Summary session={session} groupLabel={groupLabel(group)} href="/quiz/flashcard" group={group} queryString={params.toString()} />;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <ProgressBar current={index} total={queue.length} label={groupLabel(group)} />

      <div className="mt-8 rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        {reverse ? (
          <span className="block text-7xl font-bold text-ink animate-pop">{current.romaji}</span>
        ) : (
          <span className="kana-hero block text-[10rem] leading-none text-ink animate-pop">{current.char}</span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {choices.map((c, i) => {
          const isCorrect = answered && c.romaji === current.romaji;
          const isWrong = answered?.id === c.id && !answered.correct;
          return (
            <button
              key={c.id}
              onClick={() => pick(c)}
              disabled={!!answered}
              className={`group relative rounded-2xl border-2 p-5 transition ${
                reverse ? "text-4xl" : "text-xl font-semibold"
              } ${
                isCorrect
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950"
                  : isWrong
                  ? "border-rose-500 bg-rose-50 text-rose-700 animate-shake dark:bg-rose-950"
                  : "border-border bg-card hover:border-accent hover:bg-accent-soft"
              } disabled:cursor-not-allowed`}
            >
              <span className="absolute left-3 top-2 text-xs text-muted">{i + 1}</span>
              <span className={reverse ? "kana-hero" : ""}>{reverse ? c.char : c.romaji}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        Dica: aperte <kbd className="rounded bg-border px-1.5 py-0.5">1-4</kbd> no teclado
      </p>

      {answered && !answered.correct && (
        <p className="mt-4 text-center text-sm text-muted">
          <strong className={`text-ink ${!reverse ? "kana-hero" : ""}`}>{current.char}</strong> = <strong className="text-accent">{current.romaji}</strong>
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
