"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useProgress } from "@/lib/store";
import { buildQuizPool } from "@/lib/quiz";
import { parseQuizParams } from "@/lib/quiz-params";
import type { Kana } from "@/lib/types";
import { ProgressBar, Summary, groupLabel } from "@/components/QuizShared";

function TypeInner() {
  const { progress, ready, recordAnswer } = useProgress();
  const params = useSearchParams();
  const options = parseQuizParams(new URLSearchParams(params.toString()));
  const group = options.group ?? "both";
  const optKey = `${group}|${(options.columns ?? []).join(",")}`;

  const [queue, setQueue] = useState<Kana[]>([]);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0 });
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!ready) return;
    setQueue(buildQuizPool(progress, options));
    setIndex(0);
    setValue("");
    setSession({ correct: 0, total: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, optKey]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [index]);

  const current = queue[index];

  const submit = (raw: string) => {
    if (!current || feedback) return;
    const answer = raw.trim().toLowerCase();
    if (!answer) return;
    const correct = answer === current.romaji.toLowerCase();
    recordAnswer(current.id, correct);
    setSession((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setFeedback(correct ? "correct" : "wrong");
    setTimeout(() => {
      setFeedback(null);
      setValue("");
      if (index + 1 >= queue.length) setIndex(queue.length);
      else setIndex((i) => i + 1);
    }, correct ? 500 : 1500);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(value);
  };

  if (!ready) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>;
  if (queue.length === 0) return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-muted">Nada pra revisar agora!</p>
      <Link href="/learn" className="mt-4 inline-block text-accent">Ir pro alfabeto →</Link>
    </div>
  );

  if (index >= queue.length) {
    return <Summary session={session} groupLabel={groupLabel(group)} href="/quiz/type" group={group} queryString={params.toString()} />;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <ProgressBar current={index} total={queue.length} label={groupLabel(group)} />

      <div
        className={`mt-8 rounded-3xl border-2 p-10 text-center shadow-sm transition ${
          feedback === "correct"
            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
            : feedback === "wrong"
            ? "border-rose-500 bg-rose-50 animate-shake dark:bg-rose-950"
            : "border-border bg-card"
        }`}
      >
        <span className="kana-hero block text-[10rem] leading-none text-ink animate-pop">{current.char}</span>
      </div>

      <div className="mt-8">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Digite o romaji e aperte Enter"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="w-full rounded-2xl border-2 border-border bg-card p-5 text-center text-xl font-semibold outline-none transition focus:border-accent"
          disabled={!!feedback}
        />
      </div>

      {feedback === "wrong" && current && (
        <p className="mt-4 text-center text-sm text-muted">
          Correto: <strong className="text-accent">{current.romaji}</strong> — {current.mnemonic}
        </p>
      )}

      <div className="mt-6 text-center text-xs text-muted">
        Acertos: {session.correct} / {session.total}
      </div>
    </div>
  );
}

export default function TypePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>}>
      <TypeInner />
    </Suspense>
  );
}

