import Link from "next/link"

const navItems = [
  { href: "/#about", label: "Обо мне" },
  { href: "/#contact", label: "Контакты" },
  { href: "/projects", label: "Проекты" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <Link href="/" className="font-sans text-3xl leading-none" aria-label="На главную">
          К<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Основная навигация">
          <ul className="flex items-center gap-5 text-sm md:gap-9">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-primary focus-visible:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
