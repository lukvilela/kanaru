import Link from "next/link";

export default function LearnIndex() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Escolha um alfabeto</h1>
      <p className="mb-10 text-muted">
        Comece pelo hiragana — é o primeiro sistema que todo japonês aprende. Depois vá pro katakana.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/learn/hiragana"
          className="group rounded-3xl border border-border bg-card p-8 transition hover:border-accent/40 hover:shadow-xl"
        >
          <div className="mb-6 text-7xl kana-hero text-accent">あいうえお</div>
          <h2 className="mb-2 text-2xl font-bold">Hiragana</h2>
          <p className="mb-4 text-sm text-muted">
            Alfabeto básico pra palavras japonesas e gramática. 46 caracteres + 25 variações.
          </p>
          <span className="text-sm font-medium text-accent group-hover:underline">Começar →</span>
        </Link>

        <Link
          href="/learn/katakana"
          className="group rounded-3xl border border-border bg-card p-8 transition hover:border-accent/40 hover:shadow-xl"
        >
          <div className="mb-6 text-7xl kana-hero text-accent">アイウエオ</div>
          <h2 className="mb-2 text-2xl font-bold">Katakana</h2>
          <p className="mb-4 text-sm text-muted">
            Usado pra palavras estrangeiras, nomes e onomatopeias. Mesmos sons, formas mais angulares.
          </p>
          <span className="text-sm font-medium text-accent group-hover:underline">Começar →</span>
        </Link>
      </div>
    </div>
  );
}
