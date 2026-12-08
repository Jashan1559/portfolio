import SectionTitle from './SectionTitle.jsx'
import PixelIcon from './PixelIcon.jsx'
import { OpenHint } from './bits.jsx'
import { experience } from '../content.js'

export default function Experience({ onOpen }) {
  return (
    <section id="experience" aria-labelledby="exp-title" className="border-t-2 border-dashed border-rose px-5 py-14 sm:px-10 md:py-20">
      <SectionTitle id="exp-title" aside="// click a card to open it">
        Experience
      </SectionTitle>

      <ul className="grid gap-6 md:grid-cols-2">
        {experience.map((job) => (
          <li key={job.id}>
            <button
              type="button"
              onClick={() => onOpen(job)}
              aria-haspopup="dialog"
              className="card group flex h-full w-full flex-col rounded-lg border-2 border-ink bg-paper p-5 text-left shadow-[4px_4px_0_var(--color-plum)] sm:p-6"
            >
              <span className="flex w-full items-start gap-4">
                <PixelIcon name={job.icon} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-display text-xl font-extrabold tracking-tight">{job.org}</span>
                    <span className="rounded-full bg-blush px-2.5 py-0.5 font-pixel text-xs">{job.dates}</span>
                  </span>
                  <span className="mt-0.5 block font-medium text-plum">{job.title}</span>
                </span>
              </span>
              <span className="mt-4 block text-[0.97rem] text-muted">{job.short}</span>
              <OpenHint />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
