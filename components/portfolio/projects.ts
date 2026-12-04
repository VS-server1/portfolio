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
  tileClassName: string
}

export const projects: Project[] = [
  {
    slug: "digital-product",
    number: "01",
    title: "Цифровой продукт",
    type: "Концепция · интерфейс",
    year: "2025",
    summary: "Концепция цифрового продукта с акцентом на ясность и спокойный интерфейс. Описание появится здесь, когда проект будет готов к показу.",
    role: "Концепция, интерфейс",
    imageSrc: "/images/portfolio/digital-product.png",
    imageAlt: "Ноутбук и смартфон с интерфейсом цифрового продукта на рабочем столе",
    tileClassName: "bg-primary text-primary-foreground",
  },
  {
    slug: "visual-system",
    number: "02",
    title: "Визуальная система",
    type: "Айдентика · дизайн-система",
    year: "2025",
    summary: "Визуальный язык и набор компонентов, собранные в единую систему. Описание появится здесь, когда проект будет готов к показу.",
    role: "Айдентика, дизайн-система",
    imageSrc: "/images/portfolio/visual-system.png",
    imageAlt: "Элементы визуальной системы: палитра, типографические листы и фирменный знак",
    tileClassName: "bg-foreground text-background",
  },
  {
    slug: "human-experience",
    number: "03",
    title: "Опыт для людей",
    type: "Исследование · прототип",
    year: "2026",
    summary: "Исследование пользовательского опыта и прототип, проверенный на реальных людях. Описание появится здесь, когда проект будет готов к показу.",
    role: "Исследование, прототип",
    imageSrc: "/images/portfolio/human-experience.png",
    imageAlt: "Два человека обсуждают прототип интерфейса и делают заметки",
    tileClassName: "bg-muted text-foreground",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
