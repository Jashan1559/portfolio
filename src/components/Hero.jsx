import { person } from '../content.js'

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grid items-center gap-10 px-5 pb-14 pt-12 sm:px-10 md:grid-cols-[1.1fr_1fr] md:pb-20 md:pt-16">
      <div>
        <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-3 py-1 text-sm font-medium">
          <span className="status-dot h-2.5 w-2.5 rounded-full bg-sage" aria-hidden="true" />
          {person.status}
        </p>

        <h1 id="hero-title" className="mt-6 font-display text-[clamp(3rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
          Hi, I'm{' '}
          <span className="relative whitespace-nowrap">
            <span aria-hidden="true" className="absolute inset-x-[-0.12em] bottom-[0.06em] top-[0.42em] -z-0 -rotate-1 rounded-sm bg-blush" />
            <span className="relative">{person.firstName}.</span>
          </span>
          <span aria-hidden="true" className="caret ml-2 inline-block h-[0.7em] w-[0.12em] translate-y-[0.05em] bg-plum" />
        </h1>

        <p className="mt-7 max-w-[24ch] font-display text-2xl font-semibold leading-snug text-plum sm:text-[1.7rem]">
          {person.tagline}
        </p>
        <p className="mt-4 max-w-[52ch] text-muted">{person.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#experience"
            className="rounded-md border-2 border-ink bg-plum px-5 py-2.5 font-semibold text-paper shadow-[3px_3px_0_var(--color-ink)] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--color-ink)]"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="rounded-md border-2 border-ink bg-paper px-5 py-2.5 font-semibold shadow-[3px_3px_0_var(--color-ink)] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--color-ink)]"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[520px]">
        <img
          src="/art/desk-cat.webp"
          width="1182"
          height="1060"
          alt="Pixel art of a ginger cat asleep on top of a pink retro computer, next to a stack of books and a mug of tea."
          className="pixelated relative w-full"
        />
        {/* z z z floating up from the cat */}
        <div aria-hidden="true" className="zzz pointer-events-none absolute left-[24%] top-[6%] font-pixel text-2xl font-semibold text-plum">
          <span>z</span>
          <span className="text-xl">z</span>
          <span className="text-lg">z</span>
        </div>
      </div>
    </section>
  )
}
