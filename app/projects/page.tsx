import type { Metadata } from "next"
import { ProjectCard } from "@/components/portfolio/project-card"
import { projects } from "@/components/portfolio/projects"

export const metadata: Metadata = {
  title: "Проекты — Кривошеин Кирилл Иванович",
  description: "Проекты Кирилла Кривошеина: концепции, интерфейсы и дизайн-системы.",
}

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-16 md:px-10 md:pt-24">
        <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Работы</p>
        <h1 className="rise-in-delay mt-4 font-serif text-6xl leading-none md:text-8xl">
          Проекты<span className="text-primary">.</span>
        </h1>
        <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}
