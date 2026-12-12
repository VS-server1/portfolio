import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProjectCard } from "@/components/portfolio/project-card"
import { getProjects } from "@/components/portfolio/projects"

export default async function HomePage() {
  const projects = await getProjects()

  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-28">
        <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Личное портфолио · 2025 — 2026</p>
        <h1 className="rise-in-delay font-sans text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-tight">
          Кривошеин
          <br />
          <span className="italic text-primary">Кирилл</span> Иванович
          <span className="text-primary">.</span>
        </h1>
        <div className="rise-in-delay flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Пространство для проектов, идей и хорошей работы.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Смотреть проекты <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              Связаться
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 border-t border-border px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-10 md:py-20" aria-labelledby="about-heading">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Обо мне</p>
          <h2 id="about-heading" className="mt-4 font-sans text-4xl leading-tight md:text-6xl">
            Любопытство — <span className="italic text-primary">хорошее</span> начало.
          </h2>
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed">
          <p>
            Я начинающий программист. Учусь писать код, создаю свои первые проекты и постоянно развиваюсь в разработке. Мне нравится разбираться в том, как всё устроено, и превращать идеи в работающие программы. Сейчас я осваиваю современные технологии и набираюсь практики на учебных и личных проектах. Не боюсь сложных задач и ошибок — именно на них и учишься лучше всего.
          </p>
          <p className="text-muted-foreground">Сейчас наполняю портфолио. Скоро здесь будет больше.</p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 pt-8 md:px-10 md:pb-28" aria-labelledby="projects-heading">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <h2 id="projects-heading" className="font-sans text-4xl leading-none md:text-6xl">
              Проекты<span className="text-primary">.</span>
            </h2>
          </div>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}
