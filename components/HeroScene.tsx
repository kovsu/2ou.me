'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { cn } from '@/lib/utils'

const fontUrls = {
  500: '/fonts/SpaceGrotesk-500.ttf',
  600: '/fonts/SpaceGrotesk-600.ttf',
}

const backdropVertexShader = `
varying vec2 v_uv;

void main() {
  v_uv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const backdropFragmentShader = `
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;

varying vec2 v_uv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 pointer = (u_pointer * 2.0 - 1.0) * vec2(u_resolution.x / u_resolution.y, 1.0);

  float grain = fbm(p * 1.65 + vec2(u_time * 0.025, -u_time * 0.018));
  float field = sin((p.x * 1.2 + p.y * 0.7 + grain * 1.8 + u_time * 0.06) * 3.14159);
  float ridge = smoothstep(0.52, 0.96, abs(field));
  float glow = smoothstep(0.95, 0.12, length(p - pointer * 0.42));
  float sideGlow = smoothstep(0.9, 0.05, length(p - vec2(0.7, -0.32)));
  float material = grain * 0.2 + ridge * 0.08 + glow * 0.34 + sideGlow * 0.12;

  vec3 base = vec3(0.018, 0.019, 0.021);
  vec3 graphite = vec3(0.72, 0.75, 0.78);
  vec3 cold = vec3(0.22, 0.48, 0.72);
  vec3 color = base + graphite * material * 0.25;
  color += cold * pow(glow, 1.35) * 0.2;

  float vignette = smoothstep(1.35, 0.18, length(p * vec2(0.82, 1.0)));
  color *= mix(0.9, 1.08, vignette);
  color += (hash(uv + u_time) - 0.5) * 0.012;

  gl_FragColor = vec4(color, 1.0);
}
`

type TroikaTextMesh = THREE.Mesh & {
  clipRect?: [number, number, number, number]
  fillOpacity?: number
  textRenderInfo?: {
    blockBounds?: [number, number, number, number]
  }
}

type RevealLineProps = {
  color: string
  duration: number
  font: string
  fontSize: number
  fontWeight: number
  opacity: number
  position: [number, number, number]
  start: number
  text: string
}

const titleLines = [
  { text: "I'm Konv Suu.", kind: 'intro' },
  { text: 'I focus on frontend tooling,', kind: 'headline' },
  { text: 'developer experience,', kind: 'headline' },
  { text: 'and open-source maintenance.', kind: 'headline' },
] as const

const hiddenClipRect: [number, number, number, number] = [-1000, -1000, -1000, 1000]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)

    update()
    media.addEventListener('change', update)

    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

function BackdropPlane({
  active,
  reducedMotion,
}: {
  active: boolean
  reducedMotion: boolean
}) {
  const resolution = useMemo(() => new THREE.Vector2(1, 1), [])
  const pointer = useRef(new THREE.Vector2(0.68, 0.52))
  const targetPointer = useRef(new THREE.Vector2(0.68, 0.52))
  const { gl, invalidate, size, viewport } = useThree()
  const uniforms = useMemo(() => ({
    u_pointer: { value: pointer.current },
    u_resolution: { value: resolution },
    u_time: { value: 0 },
  }), [resolution])

  useEffect(() => {
    gl.getDrawingBufferSize(resolution)
    invalidate()
  }, [gl, invalidate, resolution, size.height, size.width, viewport.dpr])

  useEffect(() => {
    invalidate()

    if (!active || reducedMotion) return

    const onPointerMove = (event: PointerEvent) => {
      targetPointer.current.set(
        event.clientX / window.innerWidth,
        1 - event.clientY / window.innerHeight,
      )
    }

    window.addEventListener('pointermove', onPointerMove)

    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [active, invalidate, reducedMotion])

  useFrame(({ clock }) => {
    if (!active || reducedMotion) return

    pointer.current.lerp(targetPointer.current, 0.05)
    // eslint-disable-next-line react-hooks/immutability -- three.js uniforms are mutated per frame by design
    uniforms.u_time.value = clock.getElapsedTime()
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        args={[{
          depthTest: false,
          depthWrite: false,
          fragmentShader: backdropFragmentShader,
          uniforms,
          vertexShader: backdropVertexShader,
        }]}
      />
    </mesh>
  )
}

function RevealLine({
  color,
  duration,
  font,
  fontSize,
  fontWeight,
  opacity,
  position,
  start,
  text,
}: RevealLineProps) {
  const baseRef = useRef<TroikaTextMesh | null>(null)
  const bandRef = useRef<TroikaTextMesh | null>(null)
  const finishedRef = useRef(false)
  const readyTimeRef = useRef<number | null>(null)
  const wakeRef = useRef<TroikaTextMesh | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const { invalidate } = useThree()

  useEffect(() => {
    invalidate()
  }, [invalidate, reducedMotion])

  useFrame(({ clock }) => {
    const base = baseRef.current
    const band = bandRef.current
    const wake = wakeRef.current

    if (reducedMotion) {
      if (base) {
        base.fillOpacity = opacity
        base.clipRect = undefined
      }
      finishedRef.current = true
      return
    }

    if (finishedRef.current) return

    if (!base || !band || !wake) {
      invalidate()
      return
    }

    const bounds = band.textRenderInfo?.blockBounds

    if (!bounds) {
      invalidate()
      return
    }

    readyTimeRef.current ??= clock.elapsedTime
    const lineTime = clock.elapsedTime - readyTimeRef.current
    const sweep = reducedMotion
      ? 1.3
      : THREE.MathUtils.clamp((lineTime - start) / duration, 0, 1.3)
    const eased = 1 - Math.pow(1 - Math.min(sweep, 1), 3)
    const [left, bottom, right, top] = bounds
    const inset = fontSize * 0.28
    const width = right - left
    const bandWidth = Math.max(fontSize * 1.8, width * 0.16)
    const wakeWidth = Math.max(fontSize * 3.8, width * 0.34)
    const exit = Math.max(0, sweep - 1) * (wakeWidth + bandWidth) * 4
    const head = left - bandWidth + (width + bandWidth * 2) * eased + exit
    const revealEdge = THREE.MathUtils.clamp(head - bandWidth * 0.12, left - inset, right + inset)

    base.fillOpacity = opacity * THREE.MathUtils.smoothstep(sweep, 0.08, 0.82)
    base.clipRect = [
      left - inset,
      bottom - inset,
      revealEdge,
      top + inset,
    ]

    band.clipRect = [
      head - bandWidth * 0.5,
      bottom - inset,
      head + bandWidth * 0.5,
      top + inset,
    ]
    wake.clipRect = [
      head - wakeWidth,
      bottom - inset,
      head - bandWidth * 0.12,
      top + inset,
    ]

    if (sweep >= 1.3) {
      base.fillOpacity = opacity
      base.clipRect = undefined
      band.visible = false
      wake.visible = false
      finishedRef.current = true
      return
    }

    invalidate()
  })

  return (
    <group position={position}>
      <Text
        ref={(node) => {
          baseRef.current = node as TroikaTextMesh | null
        }}
        anchorX="center"
        anchorY="middle"
        clipRect={reducedMotion ? undefined : hiddenClipRect}
        color={color}
        fillOpacity={reducedMotion ? opacity : 0}
        font={font}
        fontSize={fontSize}
        fontWeight={fontWeight}
        lineHeight={1}
        onSync={invalidate}
        sdfGlyphSize={128}
        textAlign="center"
        whiteSpace="nowrap"
      >
        {text}
      </Text>
      {!reducedMotion && (
        <>
          <Text
            ref={(node) => {
              wakeRef.current = node as TroikaTextMesh | null
            }}
            anchorX="center"
            anchorY="middle"
            clipRect={hiddenClipRect}
            color="#67c7ff"
            fillOpacity={0.42}
            font={font}
            fontSize={fontSize}
            fontWeight={fontWeight}
            lineHeight={1}
            onSync={invalidate}
            renderOrder={1}
            sdfGlyphSize={128}
            textAlign="center"
            whiteSpace="nowrap"
          >
            {text}
          </Text>
          <Text
            ref={(node) => {
              bandRef.current = node as TroikaTextMesh | null
            }}
            anchorX="center"
            anchorY="middle"
            clipRect={hiddenClipRect}
            color="#ffffff"
            fillOpacity={1}
            font={font}
            fontSize={fontSize}
            fontWeight={fontWeight}
            lineHeight={1}
            onSync={invalidate}
            renderOrder={2}
            sdfGlyphSize={128}
            textAlign="center"
            whiteSpace="nowrap"
          >
            {text}
          </Text>
        </>
      )}
    </group>
  )
}

function TitleText() {
  const { size, viewport } = useThree()
  const pxToWorld = viewport.width / size.width
  const longestHeadline = titleLines
    .filter((line) => line.kind === 'headline')
    .reduce((longest, line) => Math.max(longest, line.text.length), 0)
  const fitHeadlinePx = (size.width - 32) / (longestHeadline * 0.54)
  const fitHeadlineHeightPx = size.height / 3.55
  const desiredHeadlinePx = Math.min(78, Math.max(28, size.width * 0.082))
  const headlinePx = Math.max(
    16,
    Math.min(desiredHeadlinePx, fitHeadlinePx, fitHeadlineHeightPx),
  )
  const headlineSize = headlinePx * pxToWorld
  const introSize = Math.min(18, Math.max(15, headlinePx * 0.24)) * pxToWorld
  const lineGap = headlineSize * 0.94
  const introY = lineGap * 1.55
  const firstHeadlineY = lineGap * 0.58
  const textColor = '#edf1f4'
  const introColor = '#a8b0b9'
  const totalDuration = 3.2
  const totalLength = titleLines.reduce((total, line) => total + line.text.length, 0)

  return (
    <>
      {titleLines.map((line, index) => {
        const length = line.text.length
        const previousLength = titleLines
          .slice(0, index)
          .reduce((total, previousLine) => total + previousLine.text.length, 0)
        const start = 0.1 + (previousLength / totalLength) * totalDuration
        const duration = Math.max(0.28, (length / totalLength) * totalDuration)
        const y = line.kind === 'intro'
          ? introY
          : firstHeadlineY - (index - 1) * lineGap

        return (
          <RevealLine
            key={line.text}
            color={line.kind === 'intro' ? introColor : textColor}
            duration={duration}
            font={line.kind === 'intro' ? fontUrls[500] : fontUrls[600]}
            fontSize={line.kind === 'intro' ? introSize : headlineSize}
            fontWeight={line.kind === 'intro' ? 500 : 600}
            opacity={line.kind === 'intro' ? 0.68 : 1}
            position={[0, y, 0]}
            start={start}
            text={line.text}
          />
        )
      })}
    </>
  )
}

export function HeroBackdrop() {
  const isHome = usePathname() === '/'
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-200',
        isHome ? 'opacity-100' : 'opacity-0',
      )}
    >
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        frameloop={isHome && !reducedMotion ? 'always' : 'demand'}
        gl={{
          antialias: false,
          depth: false,
          powerPreference: 'low-power',
          stencil: false,
        }}
      >
        <BackdropPlane active={isHome} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}

export function HeroTitle() {
  return (
    <div
      aria-hidden
      className="shader-copy-in delay-100 relative mx-auto h-36 w-full max-w-[64rem] md:h-[16.5rem] [@media(max-height:640px)_and_(orientation:landscape)]:h-36"
    >
      <Canvas
        frameloop="demand"
        camera={{ position: [0, 0, 10], zoom: 1 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          depth: false,
          powerPreference: 'low-power',
          stencil: false,
        }}
        orthographic
      >
        <TitleText />
      </Canvas>
    </div>
  )
}
