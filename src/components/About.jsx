import SectionTitle from './SectionTitle.jsx'
import Win from './Win.jsx'
import { about, currently, education } from '../content.js'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t-2 border-dashed border-rose px-5 py-14 sm:px-10 md:py-20">
      <SectionTitle id="about-title">About me</SectionTitle>

      <div className="grid items-start gap-10 md:grid-cols-[1.25fr_1fr] md:gap-12">
        <div>
          <div className="max-w-[60ch] space-y-4">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-muted">
            <span className="font-semibold text-ink">{education.degree}</span>, {education.school}, {education.dates}.{' '}
            {education.note}.
          </p>
        </div>

        <Win title="currently.txt" tone="butter" bodyClass="px-5 py-5 sm:px-6">
          <ul className="space-y-3">
            {currently.map((c) => (
              <li key={c} className="flex gap-3 text-[0.97rem] leading-snug">
                <span aria-hidden="true" className="mt-[0.3em] h-3 w-3 shrink-0 border-2 border-ink bg-paper" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Win>
      </div>
    </section>
  )
}