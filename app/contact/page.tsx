import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { contacts } from "@/components/portfolio/contacts"

export const metadata: Metadata = {
  title: "Контакты — Кривошеин Кирилл Иванович",
  description: "Свяжитесь с Кириллом Кривошеиным: Telegram, ВКонтакте, телефон или почта.",
}

export default function ContactPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-16 md:px-10 md:pt-24">
        <p className="rise-in text-sm uppercase tracking-[0.2em] text-primary">Контакты</p>
        <h1 className="rise-in-delay mt-4 font-serif text-6xl leading-none md:text-8xl">
          Есть идея?
          <br />
          <span className="italic text-primary">Давайте обсудим.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
          Свяжитесь со мной удобным способом — буду рад обсудить вашу идею.
        </p>

        <ul className="mt-16 divide-y divide-border border-y border-border">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-primary"
              >
                <span className="text-sm text-muted-foreground">{contact.label}</span>
                <span className="flex items-center gap-2 text-lg md:text-2xl">
                  {contact.value}
                  <ArrowUpRight size={20} aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
