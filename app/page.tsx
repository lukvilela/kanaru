import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden bg-gradient-to-b from-accent-soft/60 to-background">
        <div className="pointer-events-none absolute -right-32 -top-24 select-none opacity-10">
          <span className="kana-hero text-[28rem] leading-none text-accent">叶</span>
        </div>
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-6 py-24 md:py-32">
          <span className="rounded-full border border-accent/30 bg-background/60 px-3 py-1 text-xs font-medium text-accent">
            かなる — Kanaru
          </span>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Aprenda japonês do zero,<br />
            <span className="text-accent">do seu jeito</span>.
          </h1>
          <p className="max-w-2xl text-lg text-muted md:text-xl">
            Hiragana, katakana, vocabulário e kanji em trilhas curtas com SRS.
            Mnemônicos visuais, prática em 3 modos, streak diário. De graça pra começar.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/learn/hiragana"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:brightness-110"
            >
              Começar por Hiragana →
            </Link>
            <Link
              href="/quiz"
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-accent/40"
            >
              Praticar agora
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-3xl font-bold tracking-tight">Como o Kanaru ensina</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            kana="あ"
            title="Mnemônicos que colam"
            desc="Cada kana tem uma história visual que gruda na memória sem decoreba."
          />
          <FeatureCard
            kana="ル"
            title="3 modos de prática"
            desc="Flashcard, digitar romaji e drag-and-drop — o jeito que faz sentido pra você."
          />
          <FeatureCard
            kana="学"
            title="SRS inteligente"
            desc="Revise no momento certo. O sistema sabe o que você está esquecendo."
          />
          <FeatureCard
            kana="🔥"
            title="Streak diário"
            desc="Hábito é rei. 5 minutos por dia te levam mais longe que 2h no domingo."
            soft
          />
          <FeatureCard
            kana="✦"
            title="XP e progresso"
            desc="Visualize cada kana dominado. Do cinza ao verde esmeralda."
            soft
          />
          <FeatureCard
            kana="無"
            title="Zero paywall pra começar"
            desc="Todos os 92 kana do hiragana e katakana são de graça. Pague só se quiser ir além."
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-border bg-card p-10 text-center md:p-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Comece agora. Sem cadastro.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Seu progresso fica salvo no navegador. Quando quiser, a gente sincroniza.
          </p>
          <Link
            href="/learn/hiragana"
            className="mt-8 inline-block rounded-full bg-accent px-8 py-4 text-base font-semibold text-white shadow-lg shadow-accent/20 transition hover:brightness-110"
          >
            Começar a aprender →
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  kana,
  title,
  desc,
  soft,
}: {
  kana: string;
  title: string;
  desc: string;
  soft?: boolean;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-6 transition hover:border-accent/40 hover:shadow-lg">
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${
          soft ? "bg-accent-soft" : "bg-accent/10"
        } text-3xl ${soft ? "" : "kana-hero text-accent"}`}
      >
        {kana}
      </div>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted">{desc}</p>
    </div>
  );
}
