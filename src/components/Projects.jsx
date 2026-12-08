import SectionTitle from './SectionTitle.jsx'
import PixelIcon from './PixelIcon.jsx'
import { WindowButtons } from './Win.jsx'
import { OpenHint } from './bits.jsx'
import { projects, skills } from '../content.js'

// Projects as little file windows, with the skills box beside them.
export default function Projects({ onOpen }) {
  return (
    <section id="projects" aria-labelledby="proj-title" className="border-t-2 border-dashed border-rose px-5 py-14 sm:px-10 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
        <div>
          <SectionTitle id="proj-title">Projects</SectionTitle>
          <ul className="grid gap-6 sm:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => onOpen(p)}
                  aria-haspopup="dialog"
                  className="card group flex h-full w-full flex-col overflow-hidden rounded-lg border-2 border-ink bg-paper text-left shadow-[4px_4px_0_var(--color-plum)]"
                >
                  <span className={`flex w-full items-center justify-between gap-3 border-b-2 border-ink px-3 py-1.5 ${i % 2 ? 'bg-sage' : 'bg-blush'}`}>
                    <span className="truncate font-pixel text-[0.95rem] leading-none">{p.file}</span>
                    <WindowButtons />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex items-center gap-4">
                      <PixelIcon name={p.icon} size={52} />
                      <span className="font-display text-xl font-extrabold leading-tight tracking-tight">{p.name}</span>
                    </span>
                    <span className="mt-3 block text-[0.95rem] text-muted">{p.short}</span>
                    <span className="mt-3 block text-sm font-medium">{p.stack.join(', ')}</span>
                    <OpenHint />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div id="skills" aria-labelledby="skills-title">
          <SectionTitle id="skills-title">Skills</SectionTitle>
          <div className="space-y-6 rounded-xl border-2 border-dashed border-rose bg-cream/60 p-5">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="font-pixel font-semibold text-plum">{g.group}</h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full border-2 border-ink/80 bg-paper px-2.5 py-0.5 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
