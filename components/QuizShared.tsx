"use client";

import Link from "next/link";

export function ProgressBar({ current, total, label }: { current: number; total: number; label: string }) {
  const pct = Math.round((current / Math.max(total, 1)) * 100);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-muted">
        <Link href="/quiz" className="hover:text-accent">← Modos</Link>
        <span>{label} · {current}/{total}</span>
      </div>
      <div className="h-2 rounded-full bg-border">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Summary({
  session,
  groupLabel,
  href,
  group,
  queryString,
}: {
  session: { correct: number; total: number };
  groupLabel: string;
  href: string;
  group: string;
  queryString?: string;
}) {
  const pct = session.total === 0 ? 0 : Math.round((session.correct / session.total) * 100);
  const qs = queryString && queryString.length > 0 ? `?${queryString}` : `?group=${group}`;
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-16 text-center">
      <div className="text-7xl">🎉</div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Sessão completa!</h1>
      <p className="mt-2 text-muted">
        {groupLabel} · {session.correct}/{session.total} acertos ({pct}%)
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href={`${href}${qs}`} className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:brightness-110">
          Mais uma rodada →
        </Link>
        <Link href="/dashboard" className="rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:border-accent/40">
          Ver progresso
        </Link>
      </div>
    </div>
  );
}

export function groupLabel(group: string): string {
  if (group === "hiragana") return "Hiragana";
  if (group === "katakana") return "Katakana";
  return "Hiragana + Katakana";
}
