import { useEffect, useRef } from 'react'
import Win from './Win.jsx'
import PixelIcon from './PixelIcon.jsx'
import { Stack, Links } from './bits.jsx'

// A window that "opens" over the page. Built on <dialog>, so Esc, focus and
// screen readers all work. Clicking outside the window closes it too.
export default function Popup({ item, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="popup-title"
      className="popup m-auto w-[min(44rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-2rem)] overflow-visible bg-transparent p-0"
    >
      {item && (
        <Win
          title={item.file ?? `${item.id}.exe`}
          tone={item.file ? 'sage' : 'blush'}
          onClose={onClose}
          className="flex max-h-[calc(100dvh-2rem)] flex-col"
          bodyClass="overflow-y-auto p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <PixelIcon name={item.icon} size={52} />
            <div className="min-w-0">
              <h2 id="popup-title" className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {item.org ?? item.name}
              </h2>
              <p className="mt-1 font-medium text-plum">{item.title ?? item.kind}</p>
              <p className="mt-2 inline-block rounded-full bg-blush px-3 py-0.5 font-pixel text-sm">{item.dates}</p>
            </div>
          </div>

          {item.pipeline && <Pipeline steps={item.pipeline} />}

          <h3 className="mt-7 font-pixel text-lg font-semibold text-plum">What I did</h3>
          <ul className="mt-3 space-y-2.5">
            {item.points.map((p) => (
              <li key={p} className="relative pl-5">
                <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-2 w-2 bg-rose" />
                {p}
              </li>
            ))}
          </ul>

          <Stack items={item.stack} />
          <Links links={item.links} />

          {item.note && (
            <p className="mt-7 border-l-4 border-butter bg-cream px-4 py-3 text-[0.95rem] text-muted">{item.note}</p>
          )}
        </Win>
      )}
    </dialog>
  )
}

// The path the work took, drawn when the window opens.
function Pipeline({ steps }) {
  return (
    <figure className="drawing mt-7 rounded-lg bg-cream p-5">
      <figcaption className="sr-only">How the work progressed</figcaption>
      <ol className="relative grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-2">
        <span aria-hidden="true" className="pipe-line absolute left-[6px] right-[calc(20%-14px)] top-[6px] hidden h-[3px] bg-plum sm:block" />
        <span aria-hidden="true" className="absolute bottom-2 left-[6px] top-2 w-[3px] bg-plum sm:hidden" />
        {steps.map((s, i) => (
          <li key={s.label} className="pipe-step relative flex gap-4 sm:block" style={{ animationDelay: `${0.25 + i * 0.18}s` }}>
            <span aria-hidden="true" className="relative z-10 mt-1.5 block h-[15px] w-[15px] shrink-0 border-[3px] border-plum bg-blush sm:mt-0" />
            <div className="sm:mt-3 sm:pr-2">
              <p className="text-[0.95rem] font-semibold leading-tight">{s.label}</p>
              <p className="text-sm text-muted">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
