import Link from "next/link";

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

export default function QuizIndex() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Escolha um modo</h1>
      <p className="mb-10 text-muted">Cada modo treina um aspecto diferente. Alterne entre eles.</p>

      <div className="grid gap-6 md:grid-cols-3">
        {modes.map((m) => (
          <Link
            key={m.slug}
            href={`/quiz/${m.slug}`}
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
