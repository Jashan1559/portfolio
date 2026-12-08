// Small pixel-art icons drawn on a 16×16 grid, so they match the illustrations.
const C = {
  o: 'var(--color-ink)',
  b: 'var(--color-blush)',
  r: 'var(--color-rose)',
  p: 'var(--color-plum)',
  y: 'var(--color-butter)',
  s: 'var(--color-sage)',
  c: 'var(--color-paper)',
}

const grids = {
  building: [
    '................',
    '...oooooooooo...',
    '...orrrrrrrro...',
    '...orrrrrrrro...',
    '...obbbbbbbbo...',
    '...obyybbyybo...',
    '...obyybbyybo...',
    '...obbbbbbbbo...',
    '...obyybbyybo...',
    '...obyybbyybo...',
    '...obbbbbbbbo...',
    '...obbbppbbbo...',
    '...obbbppbbbo...',
    '...obbbppbbbo...',
    '.oooooooooooooo.',
    '................',
  ],
  plane: [
    '.......oo.......',
    '......obbo......',
    '......obbo......',
    '......obbo......',
    '.....oobboo.....',
    '...oobbbbbboo...',
    '.oobbbbbbbbbboo.',
    'obbbbbbbbbbbbbbo',
    'oooooobbbboooooo',
    '......obbo......',
    '......obbo......',
    '......obbo......',
    '.....oobboo.....',
    '....obbbbbbo....',
    '....oooooooo....',
    '................',
  ],
  chart: [
    '................',
    '..........ooo...',
    '..........opo...',
    '..........opo...',
    '......ooo.opo...',
    '......oro.opo...',
    '......oro.opo...',
    '......oro.opo...',
    '..ooo.oro.opo...',
    '..oso.oro.opo...',
    '..oso.oro.opo...',
    '..oso.oro.opo...',
    '..oso.oro.opo...',
    '.oooooooooooooo.',
    '................',
    '................',
  ],
  books: [
    '................',
    '................',
    '...oooooooooo...',
    '...oyyyyyyycoo..',
    '...oyyyyyyycco..',
    '...oooooooooo...',
    '..ooooooooooooo.',
    '..opppppppppcco.',
    '..opppppppppcco.',
    '..ooooooooooooo.',
    '.ooooooooooooo..',
    '.osssssssssscco.',
    '.osssssssssscco.',
    '.oooooooooooooo.',
    '................',
    '................',
  ],
}

export default function PixelIcon({ name, size = 44 }) {
  const rows = grids[name]
  if (!rows) return null
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="shrink-0"
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={C[ch]} />)),
      )}
    </svg>
  )
}
