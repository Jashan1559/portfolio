// A little desktop window: title bar + body. Used for every "window" on the page.
// Pass onClose to make the × button real (used by popups).
export default function Win({ title, tone = 'blush', as: Tag = 'div', className = '', bodyClass = '', onClose, titleId, children, ...rest }) {
  const bar = {
    blush: 'bg-blush',
    rose: 'bg-rose',
    butter: 'bg-butter',
    sage: 'bg-sage',
  }[tone]

  return (
    <Tag
      className={`overflow-hidden rounded-lg border-2 border-ink bg-paper shadow-[5px_5px_0_var(--color-plum)] ${className}`}
      {...rest}
    >
      <div className={`flex items-center justify-between gap-3 border-b-2 border-ink px-3 py-1.5 ${bar}`}>
        <span id={titleId} className="truncate font-pixel text-[0.95rem] leading-none text-ink">
          {title}
        </span>
        <WindowButtons onClose={onClose} />
      </div>
      <div className={bodyClass}>{children}</div>
    </Tag>
  )
}

const btn =
  'grid h-[18px] w-[18px] place-items-center rounded-[3px] border-2 border-ink bg-paper font-pixel text-[11px] leading-none'

export function WindowButtons({ onClose }) {
  return (
    <span className="flex shrink-0 gap-1">
      <span aria-hidden="true" className={btn}>_</span>
      <span aria-hidden="true" className={btn}>□</span>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`${btn} h-[22px] w-[22px] cursor-pointer text-[13px] hover:bg-plum hover:text-paper`}
        >
          ×
        </button>
      ) : (
        <span aria-hidden="true" className={btn}>×</span>
      )}
    </span>
  )
}
