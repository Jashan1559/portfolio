import Win from './Win.jsx'
import { person } from '../content.js'

// Lit windows in the Chandigarh skyline (as % of the image) that switch off and on.
const lights = [
  { x: 2.07, y: 80.4, w: 1.34, h: 7.6, d: 0 },
  { x: 5.48, y: 80.4, w: 1.34, h: 7.6, d: 4.5 },
  { x: 28.36, y: 89.8, w: 1.66, h: 7.0, d: 2.2 },
  { x: 61.14, y: 87.3, w: 1.38, h: 3.9, d: 6.4 },
  { x: 97.24, y: 87.2, w: 1.34, h: 7.2, d: 3.3 },
]

export default function Footer() {
  const links = [
    { label: 'Email', href: `mailto:${person.email}`, text: person.email },
    { label: 'LinkedIn', href: person.linkedin, text: 'linkedin.com/in/jashanjotkaurgill' },
    person.github && { label: 'GitHub', href: person.github, text: person.github.replace('https://', '') },
    { label: 'Resume', href: person.resume, text: 'Download PDF' },
  ].filter(Boolean)

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative border-t-2 border-ink">
      {/* sky above the skyline: same lavender as the top of the image, so they join seamlessly */}
      <div className="flex justify-center bg-[#CCADCC] px-4 pb-2 pt-14 sm:pt-20">
        <Win title="say_hello.exe" tone="blush" bodyClass="px-6 py-6 sm:px-8" className="w-full max-w-md">
          <h2 id="contact-title" className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Have something interesting in mind? Let's talk.
          </h2>
          <dl className="mt-5 grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2 text-[0.95rem]">
            {links.map((l) => (
              <div key={l.label} className="contents">
                <dt className="text-muted">{l.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={l.href}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="break-all font-semibold underline decoration-rose decoration-[3px] underline-offset-4 hover:text-plum"
                  >
                    {l.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Win>
      </div>

      <div className="relative">
        <img
          src="/art/chandigarh-dusk.webp"
          width="2172"
          height="724"
          alt="Pixel art of Chandigarh at dusk: rooftops, water tanks, power lines, and the Open Hand monument on the skyline."
          className="pixelated block h-[240px] w-full object-cover object-[45%_100%] sm:h-auto"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
          {lights.map((l) => (
            <span
              key={l.x}
              className="light-off"
              style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%`, animationDelay: `${l.d}s` }}
            />
          ))}
        </div>
      </div>

      <p className="bg-wall px-5 py-3 text-center font-pixel text-sm text-blush">
        © {new Date().getFullYear()} {person.name}. Made in Chandigarh.
      </p>
    </footer>
  )
}
