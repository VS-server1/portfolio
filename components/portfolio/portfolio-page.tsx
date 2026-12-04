import { ArrowDown, ArrowDownRight, ArrowUpRight, AtSign, Layers3, MoveUpRight } from "lucide-react"

const projects = [
  {
    number: "01",
    title: "Цифровой продукт",
    type: "Концепция · интерфейс",
    className: "project-visual--product",
    visual: (
      <div className="product-preview" aria-hidden="true">
        <div className="preview-top"><span className="preview-mark">n.</span><span className="preview-dots">···</span></div>
        <div className="preview-heading">Меньше шума.<br /><span>Больше смысла.</span></div>
        <div className="preview-lines"><i /><i /><i /></div>
        <div className="preview-action">Посмотреть проект <ArrowUpRight size={14} /></div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Визуальная система",
    type: "Айдентика · дизайн-система",
    className: "project-visual--identity",
    visual: (
      <div className="identity-preview" aria-hidden="true">
        <div className="identity-orbit"><span>К</span></div>
        <div className="identity-caption"><span>Форма<br />и функция</span><span>2025<br />/ STUDY</span></div>
        <div className="identity-grid"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Опыт для людей",
    type: "Исследование · прототип",
    className: "project-visual--experience",
    visual: (
      <div className="experience-preview" aria-hidden="true">
        <span className="experience-tag">Новая привычка</span>
        <div className="experience-sun" />
        <p>Начать<br /><em>с малого</em></p>
        <div className="experience-bottom"><span>Шаг 01 из 04</span><span className="experience-next"><ArrowUpRight size={16} /></span></div>
      </div>
    ),
  },
]

function Navigation() {
  return (
    <header className="portfolio-header">
      <a className="portfolio-logo" href="#top" aria-label="На главную">К<span>.</span></a>
      <nav className="portfolio-nav" aria-label="Основная навигация">
        <a href="#projects">Проекты</a>
        <a href="#about">Обо мне</a>
        <a className="nav-contact" href="#contact">Контакты <MoveUpRight size={14} /></a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="portfolio-hero" id="top">
      <div className="hero-eyebrow"><span className="availability-dot" /> ЛИЧНОЕ ПОРТФОЛИО <span className="hero-year">2025 — 2026</span></div>
      <h1>Кривошеин<br /><span>Кирилл</span> Иванович<span className="hero-period">.</span></h1>
      <div className="hero-bottom">
        <p className="hero-description">Пространство для проектов,<br />идей и хорошей работы.</p>
        <a className="hero-scroll" href="#projects"><span>ЛИСТАЙТЕ НИЖЕ</span><ArrowDown size={16} /></a>
        <p className="hero-index">RU <span>·</span> PORTFOLIO</p>
      </div>
      <div className="hero-side-note">ДЕЛАЮ ИДЕИ<br />ВИДИМЫМИ</div>
    </section>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      <a className={`project-visual ${project.className}`} href="#contact" aria-label={`Обсудить проект «${project.title}»`}>
        {project.visual}
        <span className="project-open"><ArrowUpRight size={18} /></span>
      </a>
      <div className="project-meta"><span>{project.number} / {project.type}</span><Layers3 size={15} /></div>
      <h3>{project.title}</h3>
    </article>
  )
}

function Projects() {
  return (
    <section className="portfolio-projects section-wrap" id="projects">
      <div className="section-heading">
        <div><span className="section-kicker">01 / ИЗБРАННОЕ</span><h2>От идеи<br />к <em>форме.</em></h2></div>
        <p>Здесь появятся проекты, над которыми я работал. Пока это место для будущих историй.</p>
      </div>
      <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
    </section>
  )
}

function About() {
  return (
    <section className="portfolio-about" id="about">
      <div className="about-inner section-wrap">
        <span className="section-kicker">02 / ОБО МНЕ</span>
        <div className="about-copy">
          <h2>Любопытство —<br />хорошее <em>начало.</em></h2>
          <p>Я Кирилл. Это мой личный сайт — место, где со временем соберутся проекты, наблюдения и то, чем мне хочется поделиться.</p>
          <p className="about-note">Сейчас наполняю портфолио. Скоро здесь будет больше.</p>
        </div>
        <div className="about-signature">К<span>.</span></div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="portfolio-contact section-wrap" id="contact">
      <div className="contact-top"><span className="section-kicker">03 / КОНТАКТ</span><AtSign size={18} /></div>
      <h2>Есть идея?<br /><em>Давайте обсудим.</em></h2>
      <p>Свяжитесь со мной удобным способом — буду рад обсудить вашу идею.</p>
      <div className="contact-methods" aria-label="Способы связи">
        <a className="contact-link" href="https://t.me/Maffishka" target="_blank" rel="noreferrer">Telegram @Maffishka <ArrowUpRight size={16} /></a>
        <a className="contact-link" href="https://vk.ru/maffishka" target="_blank" rel="noreferrer">ВКонтакте <ArrowUpRight size={16} /></a>
        <a className="contact-link" href="tel:+79832637336">+7 983 263-73-36 <ArrowUpRight size={16} /></a>
        <a className="contact-link" href="mailto:krivosheinkirill2006@gmail.com">krivosheinkirill2006@gmail.com <ArrowUpRight size={16} /></a>
      </div>
    </section>
  )
}

export function PortfolioPage() {
  return (
    <main className="portfolio-shell">
      <Navigation />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <footer className="portfolio-footer section-wrap"><span>КРИВОШЕИН КИРИЛЛ ИВАНОВИЧ</span><span>СДЕЛАНО С ВНИМАНИЕМ <ArrowDownRight size={13} /></span><a href="#top">© 2026</a></footer>
    </main>
  )
}
