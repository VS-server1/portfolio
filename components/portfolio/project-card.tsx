import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/components/portfolio/projects"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Открыть проект «${project.title}»`}
        className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-lg p-6 transition-transform duration-300 group-hover:-translate-y-1 focus-visible:-translate-y-1 md:p-8"
      >
        <span className={`absolute inset-0 ${project.tileClassName}`} aria-hidden="true" />
        <Image
          src={project.imageSrc}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-foreground/20" aria-hidden="true" />
        <span className="relative flex items-start justify-between text-primary-foreground">
          <span className="font-serif text-5xl leading-none">{project.number}</span>
          <span className="grid size-10 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </span>
        <span className="relative font-serif text-3xl leading-tight text-primary-foreground md:text-4xl">{project.title}</span>
      </Link>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <span>{project.type}</span>
        <span>{project.year}</span>
      </div>
      <h3 className="sr-only">{project.title}</h3>
    </article>
  )
}
