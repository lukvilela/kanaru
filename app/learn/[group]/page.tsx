import { notFound } from "next/navigation";
import Link from "next/link";
import { getKanaByGroup } from "@/lib/data";
import { KanaGrid } from "@/components/KanaGrid";
import type { KanaGroup } from "@/lib/types";

export function generateStaticParams() {
  return [{ group: "hiragana" }, { group: "katakana" }];
}

export default async function LearnGroup({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  if (group !== "hiragana" && group !== "katakana") notFound();

  const list = getKanaByGroup(group as KanaGroup);
  const title = group === "hiragana" ? "Hiragana" : "Katakana";
  const other = group === "hiragana" ? "katakana" : "hiragana";

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/learn" className="mb-2 inline-block text-sm text-muted hover:text-accent">← Alfabetos</Link>
          <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-muted">Clique num kana pra ver o mnemônico. Depois pratique no modo que preferir.</p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/quiz/flashcard?group=${group}`}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
          >
            Praticar {title} →
          </Link>
          <Link
            href={`/learn/${other}`}
            className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium hover:border-accent/40"
          >
            Ver {other === "hiragana" ? "Hiragana" : "Katakana"}
          </Link>
        </div>
      </div>

      <KanaGrid kana={list} />
    </div>
  );
}
