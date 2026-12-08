export default function SectionTitle({ id, children, aside }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
      <h2 id={id} className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="tape inline-block -rotate-1">{children}</span>
      </h2>
      {aside && <p className="font-pixel text-muted">{aside}</p>}
    </div>
  )
}
