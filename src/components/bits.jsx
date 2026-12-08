export function Stack({ items }) {
  if (!items?.length) return null
  return (
    <ul className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Tools used">
      {items.map((s) => (
        <li key={s} className="rounded-full border-2 border-ink/80 bg-paper px-3 py-0.5 font-medium">
          {s}
        </li>
      ))}
    </ul>
  )
}

export function Links({ links }) {
  if (!links?.length) return null
  return (
    <p className="mt-5 flex flex-wrap gap-5 font-semibold">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-rose decoration-[3px] underline-offset-4 hover:text-plum"
        >
          {l.label}
        </a>
      ))}
    </p>
  )
}

// The small "open" label at the bottom of a clickable card.
export function OpenHint() {
  return (
    <span className="mt-auto flex justify-end pt-4">
      <span className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-butter px-2.5 py-0.5 font-pixel text-sm group-hover:bg-plum group-hover:text-paper">
        <span aria-hidden="true" className="relative h-3 w-3.5 border-2 border-current before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-current" />
        Open
      </span>
    </span>
  )
}
