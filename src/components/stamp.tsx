export function Stamp({ kind }: { kind: 'note' | 'tech' }) {
  return (
    <svg className="stamp" viewBox="0 0 366 401" width="95" height="104" aria-hidden="true">
      <image
        href={kind === 'tech' ? '/wax-seal-tech.png' : '/wax-seal.png'}
        x="0"
        y="0"
        width="366"
        height="401"
      />
      <text className="waxMark" x="183" y="178" textAnchor="middle" dominantBaseline="central">
        2ou
      </text>
    </svg>
  )
}
