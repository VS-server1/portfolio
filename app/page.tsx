import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProjectCard } from "@/components/portfolio/project-card"
import { projects } from "@/components/portfolio/projects"

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-28">
        <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Личное портфолио · 2025 — 2026</p>
        <h1 className="rise-in-delay font-serif text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-tight">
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
              href="/projects"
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

      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-10" aria-labelledby="featured-heading">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 id="featured-heading" className="font-serif text-4xl leading-none md:text-5xl">
            Избранное
          </h2>
          <Link href="/projects" className="text-sm text-primary underline-offset-4 hover:underline">
            Все проекты
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}
