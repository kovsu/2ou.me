import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { ReactNode } from 'react'

let materialSrc: Promise<string> | undefined

export function getOgMaterialSrc() {
  materialSrc ??= readFile(join(process.cwd(), 'public/og-material.png'), 'base64')
    .then((image) => `data:image/png;base64,${image}`)

  return materialSrc
}

function OgMaterialBackground({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      style={{
        position: 'absolute',
        left: -90,
        top: -47,
        width: 1380,
        height: 724,
      }}
    />
  )
}

export function OgFrame({
  children,
  materialSrc,
}: {
  children: ReactNode
  materialSrc: string
}) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: '#050607',
        overflow: 'hidden',
        padding: '0 96px',
        position: 'relative',
      }}
    >
      <OgMaterialBackground src={materialSrc} />
      {children}
    </div>
  )
}

export function OgText({
  subtitle,
  title,
  titleSize = 76,
}: {
  subtitle?: string
  title: string
  titleSize?: number
}) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        width: 920,
        textAlign: 'left',
      }}
    >
      <div
        style={{
          color: '#edf1f4',
          fontSize: titleSize,
          fontWeight: 600,
          lineHeight: 1.08,
          maxWidth: 920,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            color: 'rgba(237,241,244,0.58)',
            fontSize: 24,
            fontWeight: 400,
            lineHeight: 1.5,
            marginTop: 28,
            maxWidth: 880,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  )
}
