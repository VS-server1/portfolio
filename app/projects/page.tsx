import type { Metadata } from "next"
import { ProjectCard } from "@/components/portfolio/project-card"
import { getProjects } from "@/components/portfolio/projects"

export const metadata: Metadata = {
  title: "Проекты — Кривошеин Кирилл Иванович",
  description: "Проекты и работы Кирилла Кривошеина.",
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-24 pt-16 md:px-10 md:pb-28 md:pt-24">
      <header className="mb-10 flex flex-col gap-4 md:mb-14">
        <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Портфолио</p>
        <h1 className="rise-in-delay font-sans text-5xl leading-none md:text-7xl">
          Проекты<span className="text-primary">.</span>
        </h1>
      </header>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2" aria-label="Список проектов">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  )
}
