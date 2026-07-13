/*
 * Before/after image pair. Two figures on the image material with mono
 * state labels; stacks on mobile. No slider: comparison by juxtaposition.
 */
export function Compare({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption,
}: {
  before: string
  after: string
  beforeLabel?: string
  afterLabel?: string
  caption?: string
}) {
  const sides = [
    { src: before, label: beforeLabel },
    { src: after, label: afterLabel },
  ]

  return (
    <figure className="not-prose my-8">
      <div className="grid gap-4 md:grid-cols-2">
        {sides.map((side) => (
          <div key={side.label}>
            <img
              src={side.src}
              alt={side.label}
              className="w-full rounded-surface outline outline-1 -outline-offset-1 outline-foreground/10"
            />
            <div className="mt-2 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
              {side.label}
            </div>
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-[12px] leading-[18px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
