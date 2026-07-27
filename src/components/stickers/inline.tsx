export function InlineSticker({ name, tilt = -6 }: { name: string; tilt?: number }) {
  return (
    <img
      className="mini"
      src={`/stickers/${name}.png`}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ transform: `rotate(${tilt}deg)` }}
    />
  )
}
