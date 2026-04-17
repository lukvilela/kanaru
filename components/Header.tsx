"use client";

import Link from "next/link";
import { useProgress } from "@/lib/store";

export function Header() {
  const { progress, ready } = useProgress();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="kana-hero text-2xl text-accent">叶</span>
          <span className="text-lg font-semibold tracking-tight">Kanaru</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/learn/hiragana" className="rounded-md px-3 py-1.5 hover:bg-accent-soft">Aprender</Link>
          <Link href="/quiz" className="rounded-md px-3 py-1.5 hover:bg-accent-soft">Praticar</Link>
          <Link href="/dashboard" className="rounded-md px-3 py-1.5 hover:bg-accent-soft">Progresso</Link>
          {ready && (progress.xp > 0 || progress.streak > 0) && (
            <div className="ml-3 flex items-center gap-3 rounded-full border border-border bg-card px-3 py-1 text-xs">
              <span className="flex items-center gap-1">
                <span className="text-accent">★</span>
                <span className="font-medium">{progress.xp}</span>
              </span>
              <span className="flex items-center gap-1">
                <span>🔥</span>
                <span className="font-medium">{progress.streak}</span>
              </span>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
