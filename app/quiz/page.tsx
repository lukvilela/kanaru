"use client";

import Link from "next/link";
import { useState } from "react";

const modes = [
  {
    slug: "flashcard",
    title: "Flashcard",
    desc: "Veja o kana e escolha o romaji correto. Bom pra começar.",
    emoji: "🎴",
  },
  {
    slug: "type",
    title: "Digitar",
    desc: "Digite o romaji. Auto-avança igual Tofugu. O modo mais rápido.",
    emoji: "⌨️",
  },
  {
    slug: "drag",
    title: "Arrastar",
    desc: "Arraste cada kana até o romaji certo. Visual e divertido.",
    emoji: "🫳",
  },
];

const groups = [
  { value: "both", label: "Hiragana + Katakana" },
  { value: "hiragana", label: "Só Hiragana" },
  { value: "katakana", label: "Só Katakana" },
];

const columnPresets: { label: string; cols: string[] }[] = [
  { label: "Todos", cols: [] },
  { label: "Vogais (a i u e o)", cols: ["a", "i", "u", "e", "o"] },
  { label: "Coluna A", cols: ["a"] },
  { label: "Coluna I", cols: ["i"] },
  { label: "Coluna U", cols: ["u"] },
  { label: "Coluna E", cols: ["e"] },
  { label: "Coluna O", cols: ["o"] },
];

export default function QuizIndex() {
  const [group, setGroup] = useState("both");
  const [preset, setPreset] = useState(0);
  const [reverse, setReverse] = useState(false);

  const query = new URLSearchParams();
  if (group !== "both") query.set("group", group);
  const cols = columnPresets[preset].cols;
  if (cols.length > 0) query.set("cols", cols.join(","));
  if (reverse) query.set("rev", "1");
  const qs = query.toString();

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Praticar</h1>
      <p className="mb-8 text-muted">Escolha o alfabeto e o escopo, depois o modo.</p>

      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <div className="mb-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Alfabeto</div>
          <div className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button
                key={g.value}
                onClick={() => setGroup(g.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  group === g.value ? "bg-accent text-white" : "bg-background hover:bg-accent-soft"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Escopo</div>
          <div className="flex flex-wrap gap-2">
            {columnPresets.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setPreset(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  preset === i ? "bg-accent text-white" : "bg-background hover:bg-accent-soft"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Direção (só flashcard)</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setReverse(false)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                !reverse ? "bg-accent text-white" : "bg-background hover:bg-accent-soft"
              }`}
            >
              あ → a (reconhecer)
            </button>
            <button
              onClick={() => setReverse(true)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                reverse ? "bg-accent text-white" : "bg-background hover:bg-accent-soft"
              }`}
            >
              a → あ (produzir)
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {modes.map((m) => (
          <Link
            key={m.slug}
            href={`/quiz/${m.slug}${qs ? `?${qs}` : ""}`}
            className="group rounded-3xl border border-border bg-card p-8 transition hover:border-accent/40 hover:shadow-xl"
          >
            <div className="mb-4 text-5xl">{m.emoji}</div>
            <h2 className="mb-2 text-xl font-bold">{m.title}</h2>
            <p className="mb-4 text-sm text-muted">{m.desc}</p>
            <span className="text-sm font-medium text-accent group-hover:underline">Começar →</span>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-accent-soft/40 p-5 text-sm text-muted">
        <strong className="text-ink">Dica:</strong> antes de praticar, dê uma olhada no alfabeto em{" "}
        <Link href="/learn" className="font-medium text-accent underline">/learn</Link> pra ver os mnemônicos.
      </div>
    </div>
  );
}
