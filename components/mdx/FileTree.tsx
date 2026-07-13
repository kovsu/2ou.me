/*
 * Directory listings share the code-block material. Lines ending with "/"
 * are directories and read brighter; whitespace alone carries hierarchy.
 */
export function FileTree({
  children,
  value,
}: {
  children?: string
  value?: string
}) {
  const lines = String(value ?? children ?? '')
    .replace(/^\n+|\s+$/g, '')
    .split('\n')
    .map((line) => {
      const normalized = line.replace(/\t/g, '  ')
      const indent = normalized.match(/^ */)?.[0].length ?? 0

      return {
        depth: Math.floor(indent / 2),
        name: normalized.trimStart(),
      }
    })

  return (
    <figure className="not-prose my-6">
      <pre className="overflow-x-auto rounded-surface bg-[oklch(0.14_0.004_250)] px-6 py-5 font-mono text-[13px] leading-[22px] outline outline-1 -outline-offset-1 outline-white/10">
        {lines.map((line, index) => (
          <span
            key={index}
            className="flex min-w-max"
            style={{ paddingInlineStart: `${line.depth}rem` }}
          >
            <span
              className={
                line.name.endsWith('/')
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              }
            >
              {line.name || ' '}
            </span>
          </span>
        ))}
      </pre>
    </figure>
  )
}
