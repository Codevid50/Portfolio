import { siteConfig } from '../data/siteConfig.js'

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export function Hero({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  return <section id="top" className="hero-surface min-h-[92vh] px-5 pb-20 pt-5 sm:px-8">
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-5 py-3">
      <button onClick={() => scrollTo('top')} className="shrink-0 text-[0.8rem] font-bold tracking-tight sm:text-xl">{siteConfig.displayName}<span className="text-violet-600">.</span></button>
      <nav aria-label={siteConfig.copy.mainNavigation} className="hidden items-center gap-5 lg:flex">{siteConfig.nav.map((item) => <button key={item.id} onClick={() => scrollTo(item.id)} className="muted text-sm font-medium hover:text-violet-600">{item.label}</button>)}</nav>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" onClick={onToggleTheme} className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}><span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span></button>
        <button onClick={() => scrollTo('contact')} className="button-secondary shrink-0 px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm"><span className="hidden sm:inline">{siteConfig.copy.workWithMe}</span><span className="sm:hidden">Contact</span></button>
      </div>
    </header>
    <nav aria-label={siteConfig.copy.mobileNavigation} className="mx-auto mt-3 flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2 lg:hidden">{siteConfig.nav.map((item) => <button key={item.id} onClick={() => scrollTo(item.id)} className="muted text-sm font-medium hover:text-violet-600">{item.label}</button>)}</nav>
    <div className="mx-auto grid max-w-6xl items-center gap-12 pt-16 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-24">
      <div className="hero-copy">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-violet-600">{siteConfig.shortBio}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{siteConfig.headline}</h1>
        <p className="muted mt-6 max-w-2xl text-lg leading-8 sm:text-xl">{siteConfig.subheading}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><button className="button-primary" onClick={() => scrollTo('projects')}>{siteConfig.copy.seeMyWork} <span aria-hidden="true">↘</span></button><button className="button-secondary" onClick={() => scrollTo('contact')}>{siteConfig.copy.contactMe} <span aria-hidden="true">↘</span></button></div>
        <div className="mt-10 flex flex-wrap gap-2">{siteConfig.skills.map((skill) => <span key={skill} className="tag-chip">{skill}</span>)}</div>
      </div>
      <div className="hero-portrait mx-auto w-full max-w-md lg:max-w-none">
        <div className="portrait-frame">
          <img src={siteConfig.photo} alt={`Portrait of ${siteConfig.name}`} className="h-full w-full object-cover object-[58%_35%]" />
        </div>
        <div className="portrait-caption"><span className="portrait-caption-dot" aria-hidden="true" />Building practical software</div>
      </div>
    </div>
  </section>
}
