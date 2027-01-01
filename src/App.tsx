import { useEffect, useState } from 'react'
import { Hero } from './components/Hero'
import { siteConfig } from './data/siteConfig.js'

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="mb-10"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">{eyebrow}</p><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2></div>
}

function ProjectPreview({ title, image }: { title: string; image?: string }) {
  const [imageMissing, setImageMissing] = useState(false)
  return <div className="project-preview">{image && !imageMissing ? <img src={image} alt={`${title} screenshot`} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" onError={() => setImageMissing(true)} /> : <span className="text-center text-3xl font-semibold text-violet-700/80">{title}</span>}</div>
}

function Services() {
  return <section id="services" className="section-pad"><div className="mx-auto max-w-6xl"><SectionTitle eyebrow={siteConfig.copy.servicesEyebrow} title={siteConfig.copy.servicesTitle}/><div className="grid gap-4 md:grid-cols-3">{siteConfig.services.map((item) => <article key={item.title} className="surface-card"><span className="mb-7 block text-2xl text-violet-600">✳</span><h3 className="mb-3 text-xl font-semibold">{item.title}</h3><p className="muted leading-7">{item.text}</p></article>)}</div></div></section>
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<(typeof siteConfig.projects)[number] | null>(null)
  const filters = siteConfig.copy.projectFilters
  const projects = filter === filters[0] ? siteConfig.projects : siteConfig.projects.filter((project) => project.category === filter)
  return <section id="projects" className="section-pad bg-soft"><div className="mx-auto max-w-6xl"><SectionTitle eyebrow="Selected work" title="Projects built to solve real tasks."/><div className="mb-8 flex flex-wrap gap-2">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${filter === item ? 'border-violet-600 bg-violet-600 text-white' : 'border-line hover:border-violet-500'}`}>{item}</button>)}</div><div className="grid gap-5 sm:grid-cols-2">{projects.map((project) => <button key={project.title} onClick={() => setSelected(project)} className="surface-card group overflow-hidden p-0 text-left"><ProjectPreview title={project.title} image={project.image}/><div className="p-6"><div className="mb-3 flex items-center justify-between gap-3"><h3 className="text-xl font-semibold">{project.title}</h3>{project.badge && <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">{project.badge}</span>}</div><p className="muted line-clamp-2 leading-7">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="tag-chip">{tag}</span>)}</div><p className="mt-5 text-sm font-semibold text-violet-700">View project <span aria-hidden="true">↗</span></p></div></button>)}</div></div>
    {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4" onClick={() => setSelected(null)}><div role="dialog" aria-modal="true" aria-label={selected.title} className="surface-card max-h-[90vh] w-full max-w-xl overflow-y-auto" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between gap-4"><div><p className="mb-2 text-sm uppercase tracking-wider text-violet-600">{selected.category}</p><h3 className="text-2xl font-bold">{selected.title}</h3></div><button className="rounded-full border border-line px-3 py-1" onClick={() => setSelected(null)} aria-label="Close project details">×</button></div><p className="muted mt-5 leading-7">{selected.description}</p>{selected.badge && <p className="mt-4 text-sm font-semibold text-violet-700">{selected.badge}</p>}<div className="mt-5 flex flex-wrap gap-2">{selected.tags.map((tag) => <span key={tag} className="tag-chip">{tag}</span>)}</div>{selected.note && <p className="muted mt-5 text-sm">{selected.note}</p>}<div className="mt-7 flex flex-wrap gap-3">{selected.demo && <a className="button-primary" href={selected.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}{selected.source && <a className="button-secondary" href={selected.source} target="_blank" rel="noreferrer">Source ↗</a>}</div></div></div>}
  </section>
}

function Process() {
  return <section id="process" className="section-pad"><div className="mx-auto max-w-6xl"><SectionTitle eyebrow={siteConfig.copy.processEyebrow} title={siteConfig.copy.processTitle}/><div className="grid gap-4 md:grid-cols-3">{siteConfig.process.map((item) => <article key={item.title} className="surface-card"><h3 className="mb-4 text-xl font-semibold">{item.title}</h3><p className="muted leading-7">{item.text}</p></article>)}</div></div></section>
}

function About() {
  return <section id="about" className="section-pad bg-soft"><div className="mx-auto max-w-4xl"><SectionTitle eyebrow={siteConfig.copy.aboutEyebrow} title={siteConfig.copy.aboutTitle}/><p className="muted max-w-3xl leading-8">{siteConfig.about}</p><div className="mt-7 flex flex-wrap gap-2">{siteConfig.skills.map((skill) => <span key={skill} className="tag-chip">{skill}</span>)}</div></div></section>
}

function FAQ() {
  return <section id="faq" className="section-pad"><div className="mx-auto max-w-3xl"><SectionTitle eyebrow={siteConfig.copy.faqEyebrow} title={siteConfig.copy.faqTitle}/><div className="divide-y divide-(--line)">{siteConfig.faq.map((item) => <details key={item.question} className="py-5"><summary className="cursor-pointer text-lg font-semibold">{item.question}</summary><p className="muted mt-3 leading-7">{item.answer}</p></details>)}</div></div></section>
}

function Contact() {
  return <section id="contact" className="section-pad bg-soft"><div className="mx-auto max-w-4xl text-center"><SectionTitle eyebrow={siteConfig.copy.contactEyebrow} title={siteConfig.contact.heading}/><div className="flex flex-col justify-center gap-3 sm:flex-row">{siteConfig.contact.links.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="button-primary min-w-48">{link.label} ↗</a>)}</div></div></section>
}

function Footer() {
  return <footer className="border-t border-line px-5 py-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row"><a href="#top" onClick={(event) => { event.preventDefault(); scrollTo('top') }} className="text-base font-bold sm:text-lg">{siteConfig.displayName}<span className="text-violet-600">.</span></a><div className="flex flex-wrap justify-center gap-5">{siteConfig.contact.links.map((link) => <a className="muted text-sm hover:text-violet-600" key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{link.label}</a>)}</div><p className="muted text-sm">© {new Date().getFullYear()} {siteConfig.displayName}</p></div></footer>
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return <><Hero theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} /> <main><Services/><Projects/><Process/><About/><FAQ/><Contact/></main><Footer/></>
}
