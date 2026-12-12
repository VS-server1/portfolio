import { cms } from "@/lib/cms"

export type Project = {
  slug: string
  number: string
  title: string
  type: string
  year: string
  summary: string
  role: string
  imageSrc: string
  imageAlt: string
}

export async function getProjects(): Promise<Project[]> {
  const entries = await cms.getEntries("projects")

  return entries
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({
      slug: entry.slug,
      number: entry.data.number,
      title: entry.title,
      type: entry.data.type,
      year: entry.data.year,
      summary: entry.data.summary,
      role: entry.data.role,
      imageSrc: entry.data.image,
      imageAlt: entry.data.imageAlt,
    }))
    .sort((first, second) => first.number.localeCompare(second.number))
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects()
  return projects.find((project) => project.slug === slug)
}
