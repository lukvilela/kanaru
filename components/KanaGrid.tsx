"use client";

import { useState } from "react";
import type { Kana } from "@/lib/types";
import { useProgress } from "@/lib/store";
import { masteryColor } from "@/lib/srs";

export function KanaGrid({ kana }: { kana: Kana[] }) {
  const { progress, ready } = useProgress();
  const [selected, setSelected] = useState<Kana | null>(null);

  const groups: Record<string, Kana[]> = {
    "Básico (gojuon)": kana.filter((k) => k.category === "gojuon"),
    "Dakuten (゛)": kana.filter((k) => k.category === "dakuten"),
    "Handakuten (゜)": kana.filter((k) => k.category === "handakuten"),
  };

  return (
    <div className="space-y-10">
      {Object.entries(groups).map(([label, items]) =>
        items.length === 0 ? null : (
          <section key={label}>
            <h2 className="mb-4 text-lg font-semibold text-muted">{label}</h2>
            <div className="grid grid-cols-5 gap-3 md:grid-cols-10">
              {items.map((k) => {
                const level = ready ? progress.kana[k.id]?.level ?? 0 : 0;
                return (
                  <button
                    key={k.id}
                    onClick={() => setSelected(k)}
                    className={`group relative aspect-square rounded-xl border border-border p-2 transition hover:border-accent hover:shadow-md ${masteryColor(level)}`}
                  >
                    <span className="kana-hero block text-3xl md:text-4xl">{k.char}</span>
                    <span className="mt-1 block text-[11px] text-muted">{k.romaji}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-pop w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="kana-hero block text-8xl text-accent">{selected.char}</span>
                <span className="mt-2 block text-2xl font-semibold">{selected.romaji}</span>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-full border border-border p-2 text-muted hover:bg-accent-soft"
                aria-label="Fechar"
              >
                ✕
              </button>
            </div>
            <div className="mt-6 rounded-2xl bg-accent-soft/60 p-4">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">Mnemônico</div>
              <p className="text-sm text-ink">{selected.mnemonic}</p>
            </div>
            {ready && progress.kana[selected.id] && (
              <div className="mt-4 flex gap-4 text-xs text-muted">
                <span>Nível {progress.kana[selected.id].level}/7</span>
                <span>✓ {progress.kana[selected.id].correctCount}</span>
                <span>✗ {progress.kana[selected.id].incorrectCount}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
