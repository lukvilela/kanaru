"use client";

import Link from "next/link";
import { useProgress } from "@/lib/store";
import { hiragana, katakana } from "@/lib/data";
import { masteryColor, isDue } from "@/lib/srs";
import type { Kana } from "@/lib/types";

export default function DashboardPage() {
  const { progress, ready, resetProgress } = useProgress();

  if (!ready) return <div className="mx-auto max-w-2xl px-6 py-20 text-center text-muted">Carregando…</div>;

  const totalAnswers = progress.totalCorrect + progress.totalIncorrect;
  const accuracy = totalAnswers === 0 ? 0 : Math.round((progress.totalCorrect / totalAnswers) * 100);

  const mastered = Object.values(progress.kana).filter((p) => p.level >= 5).length;
  const dueCount = Object.values(progress.kana).filter((p) => isDue(p)).length;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold tracking-tight">Seu progresso</h1>

      <div className="mb-10 grid gap-4 md:grid-cols-4">
        <Stat label="XP" value={progress.xp} accent />
        <Stat label="Streak" value={`${progress.streak} 🔥`} />
        <Stat label="Dominados" value={`${mastered}/142`} />
        <Stat label="Precisão" value={`${accuracy}%`} />
      </div>

      {dueCount > 0 && (
        <div className="mb-10 rounded-2xl border border-accent/30 bg-accent-soft/50 p-5 flex items-center justify-between">
          <div>
            <strong className="text-ink">{dueCount} kana</strong>{" "}
            <span className="text-muted">esperando revisão agora.</span>
          </div>
          <Link href="/quiz/flashcard" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">
            Revisar →
          </Link>
        </div>
      )}

      <Section title="Hiragana" list={hiragana} />
      <Section title="Katakana" list={katakana} />

      <div className="mt-16 border-t border-border pt-6">
        <button
          onClick={() => {
            if (confirm("Resetar todo o progresso? Essa ação não pode ser desfeita.")) resetProgress();
          }}
          className="text-sm text-muted hover:text-accent"
        >
          Resetar progresso
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border border-border p-5 ${accent ? "bg-accent text-white" : "bg-card"}`}>
      <div className={`text-xs uppercase tracking-wide ${accent ? "text-white/70" : "text-muted"}`}>{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
    </div>
  );
}

function Section({ title, list }: { title: string; list: Kana[] }) {
  const { progress } = useProgress();
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="grid grid-cols-10 gap-2 md:grid-cols-20">
        {list.map((k) => {
          const level = progress.kana[k.id]?.level ?? 0;
          return (
            <div
              key={k.id}
              title={`${k.romaji} · nível ${level}/7`}
              className={`aspect-square rounded-lg border border-border flex items-center justify-center ${masteryColor(level)}`}
            >
              <span className="kana-hero text-lg">{k.char}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
