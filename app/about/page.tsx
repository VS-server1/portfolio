import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Обо мне — Кривошеин Кирилл Иванович",
  description: "Кирилл Кривошеин: личный сайт, проекты, наблюдения и то, чем хочется поделиться.",
}

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-20 md:px-10 md:pt-24">
        <div>
          <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Обо мне</p>
          <h1 className="rise-in-delay mt-4 font-serif text-6xl leading-none md:text-7xl">
            Любопытство — <span className="italic text-primary">хорошее</span> начало.
          </h1>
        </div>
        <div className="rise-in-delay flex flex-col gap-6 text-lg leading-relaxed">
          <p>
            Я Кирилл. Это мой личный сайт — место, где со временем соберутся проекты, наблюдения и то, чем мне хочется поделиться.
          </p>
          <p className="text-muted-foreground">
            Сейчас наполняю портфолио. Скоро здесь будет больше.
          </p>
        </div>
      </section>
    </main>
  )
}
