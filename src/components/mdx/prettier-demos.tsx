import { Play, RotateCcw } from 'lucide-react'
import { useState } from 'react'

type TokenKind = 'plain' | 'punct' | 'tag' | 'str' | 'kw' | 'comment' | 'err' | 'ok'

interface Token {
  t: string
  k?: TokenKind
}

interface HighlightLine {
  tokens: Token[]
  mark?: 'warn' | 'err' | 'ok'
}

function CodeLines({ lines }: { lines: HighlightLine[] }) {
  return (
    <pre className="pdCode">
      <code>
        {lines.map((line, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: static demo lines per state
            key={i}
            className="pdLine"
            data-mark={line.mark}
          >
            {line.tokens.map((tok, j) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: static tokens per line
                key={j}
                className={tok.k ? `tok-${tok.k}` : undefined}
              >
                {tok.t}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  )
}

type PassMode = 'before' | 'after'

const PASS_LINES: Record<PassMode, Record<0 | 1 | 2, HighlightLine[]>> = {
  before: {
    0: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  : ' },
          { t: '<', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
    1: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        mark: 'warn',
        tokens: [
          { t: '  :' },
          { t: '{', k: 'punct' },
          { t: '" "', k: 'str' },
          { t: '}', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
    2: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        mark: 'err',
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ':', k: 'err' },
          { t: '{', k: 'punct' },
          { t: '" "', k: 'str' },
          { t: '}', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
  },
  after: {
    0: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  : ' },
          { t: '<', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
    1: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        mark: 'ok',
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ':', k: 'ok' },
          { t: '{', k: 'punct' },
          { t: '" "', k: 'str' },
          { t: '}', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
    2: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        mark: 'ok',
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: 'x' },
          { t: '</', k: 'punct' },
          { t: 'b', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ':', k: 'ok' },
          { t: '{', k: 'punct' },
          { t: '" "', k: 'str' },
          { t: '}', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  <', k: 'punct' },
          { t: 'Foo', k: 'tag' },
          { t: ' attribute=', k: 'punct' },
          { t: '"aaaaaaaaaaaaaaaaaaaaaaaaaaa"', k: 'str' },
          { t: ' />', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'div', k: 'tag' },
          { t: '>', k: 'punct' },
          { t: ';' },
        ],
      },
    ],
  },
}

/** Interactive 2-pass idempotency demo for Prettier #20104. */
export function PrettierPassDemo() {
  const [mode, setMode] = useState<PassMode>('before')
  const [pass, setPass] = useState<0 | 1 | 2>(0)

  const switchMode = (next: PassMode) => {
    setMode(next)
    setPass(0)
  }

  const runNext = () => setPass((p) => (p < 2 ? ((p + 1) as 0 | 1 | 2) : 0))

  const caption =
    pass === 0
      ? '原始输入。点击右上角运行两次格式化，观察冒号位置的变化。'
      : mode === 'before' && pass === 1
        ? '第 1 次格式化：冒号留在下一行。再点一次试试。'
        : mode === 'before' && pass === 2
          ? '第 2 次格式化：冒号缩回了 <b>x</b> 后面，两次输出不一致。'
          : pass === 1
            ? '第 1 次格式化：一步到位。再点一次验证幂等性。'
            : '第 2 次格式化：输出完全一致，满足幂等检查。'

  const tone = pass === 0 ? undefined : mode === 'before' ? (pass === 1 ? 'warn' : 'err') : 'ok'

  return (
    <figure className="pdFigure" aria-label="Prettier 两次格式化幂等性演示">
      <div className="pdStage">
        <div className="pdBar">
          <div className="pdTabs" role="tablist" aria-label="版本切换">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'before'}
              data-on={mode === 'before' ? '' : undefined}
              onClick={() => switchMode('before')}
            >
              修复前
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'after'}
              data-on={mode === 'after' ? '' : undefined}
              onClick={() => switchMode('after')}
            >
              #20104
            </button>
          </div>

          <button type="button" className="pdAction" onClick={runNext}>
            {pass === 2 ? (
              <RotateCcw size={11} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Play size={11} strokeWidth={1.8} aria-hidden="true" />
            )}
            <span>{pass === 0 ? 'Format (1/2)' : pass === 1 ? 'Format (2/2)' : 'Reset'}</span>
          </button>
        </div>

        <CodeLines lines={PASS_LINES[mode][pass]} />
      </div>

      <figcaption className="pdCap" data-tone={tone}>
        {caption}
      </figcaption>
    </figure>
  )
}

type SemiStage = 'before' | '20429' | '20557'

interface SemiCase {
  lines: HighlightLine[]
  tone: 'ok' | 'err'
  caption: string
}

function buildSemiLines(semi: boolean, hasSourceSemi: boolean, stage: SemiStage): SemiCase {
  if (hasSourceSemi) {
    const extraSemi = !semi && stage === 'before'
    return {
      tone: extraSemi ? 'err' : 'ok',
      caption: extraSemi
        ? '--no-semi 下，被 prettier-ignore 的属性末尾多印了一个分号。'
        : stage === '20429' && !semi
          ? '#20429 修掉了多余的分号。切到右侧「无分号」看看副作用。'
          : '输出正常，保留单一分号。',
      lines: [
        { tokens: [{ t: 'class', k: 'kw' }, { t: ' C ' }, { t: '{', k: 'punct' }] },
        { tokens: [{ t: '  // prettier-ignore', k: 'comment' }] },
        {
          mark: extraSemi ? 'err' : undefined,
          tokens: [
            { t: '  property  =  1' },
            { t: ';', k: 'punct' },
            ...(extraSemi ? [{ t: ';', k: 'err' as const }] : []),
          ],
        },
        {
          tokens: [
            { t: '  [', k: 'punct' },
            { t: 'computed' },
            { t: '] = 2', k: 'punct' },
            ...(semi ? [{ t: ';', k: 'punct' as const }] : []),
          ],
        },
        { tokens: [{ t: '}', k: 'punct' }] },
      ],
    }
  }

  const missingSemi = semi && stage === '20429'
  const restoredSemi = semi && stage === '20557'
  const showSemi = semi && stage !== '20429'

  return {
    tone: missingSemi ? 'err' : 'ok',
    caption: missingSemi
      ? '回归 bug：semi: true 下，原本无分号的属性被吞掉了结尾分号。'
      : restoredSemi
        ? '#20557 补齐 node.__contentEnd 后，分号恢复正常。'
        : semi
          ? 'semi: true 下正常补齐结尾分号。'
          : '--no-semi 下无需补分号。',
    lines: [
      { tokens: [{ t: 'class', k: 'kw' }, { t: ' C ' }, { t: '{', k: 'punct' }] },
      { tokens: [{ t: '  // prettier-ignore', k: 'comment' }] },
      {
        mark: missingSemi ? 'err' : restoredSemi ? 'ok' : undefined,
        tokens: [
          { t: '  property' },
          ...(showSemi
            ? [{ t: ';', k: restoredSemi ? ('ok' as const) : ('punct' as const) }]
            : missingSemi
              ? [{ t: '  // 少了 ;', k: 'err' as const }]
              : []),
        ],
      },
      { tokens: [{ t: '}', k: 'punct' }] },
    ],
  }
}

/** Interactive stage + option explorer for #20429 and #20557. */
export function SemicolonMatrixDemo() {
  const [stage, setStage] = useState<SemiStage>('20429')
  const [semi, setSemi] = useState(true)
  const [hasSourceSemi, setHasSourceSemi] = useState(false)

  const current = buildSemiLines(semi, hasSourceSemi, stage)

  const pickStage = (next: SemiStage) => {
    setStage(next)
    if (next === 'before') {
      setSemi(false)
      setHasSourceSemi(true)
    } else if (next === '20429') {
      setSemi(true)
      setHasSourceSemi(false)
    }
  }

  return (
    <figure className="pdFigure" aria-label="Prettier #20429 与 #20557 分号边界演示">
      <div className="pdStage">
        <div className="pdBar">
          <div className="pdTabs" role="tablist" aria-label="修复阶段">
            {(
              [
                ['before', '修复前'],
                ['20429', '#20429'],
                ['20557', '#20557'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={stage === key}
                data-on={stage === key ? '' : undefined}
                onClick={() => pickStage(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="pdToggles">
            <button
              type="button"
              className="pdAction"
              aria-pressed={semi}
              onClick={() => setSemi((v) => !v)}
            >
              {semi ? 'semi: true' : '--no-semi'}
            </button>
            <button
              type="button"
              className="pdAction"
              aria-pressed={hasSourceSemi}
              onClick={() => setHasSourceSemi((v) => !v)}
            >
              {hasSourceSemi ? '源码带分号' : '源码无分号'}
            </button>
          </div>
        </div>

        <CodeLines lines={current.lines} />
      </div>

      <figcaption className="pdCap" data-tone={current.tone}>
        {current.caption}
      </figcaption>
    </figure>
  )
}

type StyleCaseKey = 'mustache' | 'empty-lang' | 'plain'

const STYLE_DATA: Record<
  StyleCaseKey,
  {
    label: string
    hasFixToggle: boolean
    before: HighlightLine[]
    after: HighlightLine[]
    beforeCap: string
    afterCap: string
  }
> = {
  mustache: {
    label: '含 {{mustache}}',
    hasFixToggle: true,
    before: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        tokens: [
          { t: '  a ', k: 'plain' },
          { t: '{', k: 'punct' },
        ],
      },
      {
        mark: 'err',
        tokens: [{ t: '    color:' }, { t: '{{foo}}}', k: 'err' }],
      },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    after: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      {
        mark: 'ok',
        tokens: [{ t: '  a { color:' }],
      },
      { tokens: [{ t: '  {{foo}}', k: 'str' }] },
      { tokens: [{ t: '  }', k: 'punct' }] },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    beforeCap: '修复前：强行交给 CSS 打印器，把花括号和模板表达式挤成非法语法。',
    afterCap: '#20030 修复后：识别到模板插值后跳过 CSS 打印器，保留合法结构。',
  },
  'empty-lang': {
    label: 'lang=""',
    hasFixToggle: true,
    before: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: ' lang=', k: 'punct' },
          { t: '""', k: 'str' },
          { t: '>', k: 'punct' },
        ],
      },
      { mark: 'err', tokens: [{ t: '  a {' }] },
      { tokens: [{ t: '    color: red;' }] },
      { tokens: [{ t: '  }', k: 'punct' }] },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    after: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: ' lang=', k: 'punct' },
          { t: '""', k: 'str' },
          { t: '>', k: 'punct' },
        ],
      },
      { mark: 'ok', tokens: [{ t: '  a { color: red }' }] },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    beforeCap: '修复前：空的 lang="" 仍被当成 CSS 改写。',
    afterCap: '#20031 修复后：未明确声明 CSS 时不再擅自格式化内容。',
  },
  plain: {
    label: '纯 CSS',
    hasFixToggle: false,
    before: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      { tokens: [{ t: '  a {' }] },
      { tokens: [{ t: '    color: red;' }] },
      { tokens: [{ t: '  }', k: 'punct' }] },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    after: [
      {
        tokens: [
          { t: '<', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
      { tokens: [{ t: '  a {' }] },
      { tokens: [{ t: '    color: red;' }] },
      { tokens: [{ t: '  }', k: 'punct' }] },
      {
        tokens: [
          { t: '</', k: 'punct' },
          { t: 'style', k: 'tag' },
          { t: '>', k: 'punct' },
        ],
      },
    ],
    beforeCap: '纯文本 CSS 仍正常交给内嵌 CSS 打印器处理。',
    afterCap: '纯文本 CSS 仍正常交给内嵌 CSS 打印器处理。',
  },
}

/** Interactive boundary demo for Handlebars <style> (#20030 & #20031). */
export function StyleBoundaryDemo() {
  const [caseKey, setCaseKey] = useState<StyleCaseKey>('mustache')
  const [fixed, setFixed] = useState(false)

  const item = STYLE_DATA[caseKey]
  const lines = fixed || !item.hasFixToggle ? item.after : item.before
  const caption = fixed || !item.hasFixToggle ? item.afterCap : item.beforeCap
  const tone = !item.hasFixToggle ? 'ok' : fixed ? 'ok' : 'err'

  return (
    <figure className="pdFigure" aria-label="Handlebars style 边界判断演示">
      <div className="pdStage">
        <div className="pdBar">
          <div className="pdTabs" role="tablist" aria-label="模板输入">
            {(Object.keys(STYLE_DATA) as StyleCaseKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={caseKey === key}
                data-on={caseKey === key ? '' : undefined}
                onClick={() => {
                  setCaseKey(key)
                  setFixed(false)
                }}
              >
                {STYLE_DATA[key].label}
              </button>
            ))}
          </div>

          {item.hasFixToggle ? (
            <button
              type="button"
              className="pdAction"
              aria-pressed={fixed}
              onClick={() => setFixed((v) => !v)}
            >
              {fixed ? '看修复前' : '看修复后'}
            </button>
          ) : null}
        </div>

        <CodeLines lines={lines} />
      </div>

      <figcaption className="pdCap" data-tone={tone}>
        {caption}
      </figcaption>
    </figure>
  )
}
