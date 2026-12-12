import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import { getProject, getProjects } from "@/components/portfolio/projects"

type ProjectPageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  return {
    title: project ? `${project.title} — Кривошеин Кирилл Иванович` : "Проект не найден",
    description: project?.summary,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const [project, projects] = await Promise.all([getProject(slug), getProjects()])

  if (!project || projects.length === 0) notFound()

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:px-10 md:pt-20">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft size={16} aria-hidden="true" /> Все проекты
        </Link>

        <header className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">
              {project.number} · {project.type}
            </p>
            <h1 className="rise-in-delay mt-4 font-sans text-6xl leading-none md:text-8xl">{project.title}</h1>
          </div>
          <dl className="rise-in-delay grid grid-cols-2 gap-x-10 gap-y-2 text-sm md:text-right">
            <dt className="text-muted-foreground">Год</dt>
            <dd>{project.year}</dd>
            <dt className="text-muted-foreground">Роль</dt>
            <dd>{project.role}</dd>
          </dl>
        </header>

        <div className="relative mt-14 flex aspect-[16/9] items-end overflow-hidden rounded-lg bg-muted p-8 md:p-12">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 1152px"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-foreground/10" aria-hidden="true" />
          <span className="relative font-sans text-8xl leading-none text-primary-foreground opacity-90 md:text-9xl" aria-hidden="true">{project.number}</span>
        </div>

        <div className="mt-14 max-w-2xl">
          <p className="text-lg leading-relaxed text-foreground">{project.summary}</p>
        </div>

        <nav aria-label="Другие проекты" className="mt-24 border-t border-border pt-10">
          <Link href={`/projects/${nextProject.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="block text-sm text-muted-foreground">Следующий проект</span>
              <span className="mt-2 block font-sans text-4xl leading-tight group-hover:text-primary md:text-5xl">{nextProject.title}</span>
            </span>
            <ArrowRight size={28} aria-hidden="true" className="shrink-0 text-primary transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </article>
    </main>
  )
}
