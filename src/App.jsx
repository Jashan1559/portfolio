import { useState } from 'react'
import { WindowButtons } from './components/Win.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Popup from './components/Popup.jsx'
import Footer from './components/Footer.jsx'
import { person } from './content.js'

const nav = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

// The whole site sits inside one big desktop window.
export default function App() {
  const [open, setOpen] = useState(null)

  return (
    <div className="px-2 py-2 sm:px-6 sm:py-8">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-[8px_8px_0_var(--color-plum)]">
        <header className="sticky top-0 z-40 border-b-2 border-ink bg-blush">
          <nav aria-label="Main" className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
            <a href="#main" className="font-pixel text-xl font-semibold">
              {person.firstName.toLowerCase()}.exe
            </a>
            <ul className="hidden items-center gap-6 text-[0.95rem] font-medium md:flex">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-plum hover:underline hover:decoration-2 hover:underline-offset-4">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              <a
                href={person.resume}
                className="rounded-md border-2 border-ink bg-paper px-3 py-1 text-sm font-semibold shadow-[2px_2px_0_var(--color-ink)] hover:translate-x-px hover:translate-y-px hover:shadow-[1px_1px_0_var(--color-ink)]"
              >
                Resume
              </a>
              <span className="hidden sm:block">
                <WindowButtons />
              </span>
            </div>
          </nav>
        </header>

        <main id="main">
          <Hero />
          <About />
          <Experience onOpen={setOpen} />
          <Projects onOpen={setOpen} />
        </main>
        <Footer />
      </div>

      <Popup item={open} onClose={() => setOpen(null)} />
    </div>
  )
}
