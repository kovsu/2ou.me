/* biome-ignore-all lint/a11y/useValidAriaRole: Quote and ExchangeTurn consume role as editorial copy, not as an ARIA attribute. */
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment } from 'react'
import {
  Aside,
  Details,
  Exchange,
  ExchangeTurn,
  Quote,
  Step,
  Steps,
  Timeline,
  TimelineItem,
} from './blocks'
import { Callout } from './callout'
import { CodeTabs, FileTree, Pre } from './code'
import { BarChart, Stat, Stats } from './data'
import { mdxComponents } from './index'
import { Compare, Figure, GalleryImage, ImageGallery, Sequence, Video } from './media'
import { GitHubCard, LinkCard, ReferenceList } from './refs'

const MarkdownAnchor = mdxComponents.a
const MarkdownImage = mdxComponents.img
const MarkdownPre = mdxComponents.pre
const MarkdownTable = mdxComponents.table

const FONT_CODE = [
  '@font-face {',
  "  font-family: 'Chill Round Gothic';",
  '  font-weight: 700;',
  "  src: url('./structural-700.woff2') format('woff2');",
  '}',
].join('\n')

const ROUTE_CODE = [
  "export const Route = createFileRoute('/writing/$slug')({",
  '  component: Article,',
  '  loader: async ({ params }) => {',
  '    const doc = posts.find((post) => post.slug === params.slug)',
  '    if (!doc) throw notFound()',
  '    await postPromise(params.slug)',
  '  },',
  '})',
].join('\n')

function StoryIntro({ index, title, lead }: { index: string; title: string; lead: string }) {
  return (
    <header className="storyIntro">
      <p className="storyIntroIndex">ARTICLE SYSTEM / {index}</p>
      <h1>{title}</h1>
      <p className="storyIntroLead">{lead}</p>
    </header>
  )
}

function SpecimenLabel({ children }: { children: string }) {
  return <p className="storySpecimenLabel">{children}</p>
}

function FoundationsScene() {
  return (
    <>
      <StoryIntro
        index="01"
        title="Foundations"
        lead="同一套正文舞台中的标题、段落、行内语义、列表、脚注和原生 Markdown 覆盖器。"
      />

      <h2>文字层级</h2>
      <p>
        漫画的阅读节奏不来自频繁换字体，而来自字号、字重、留白和场景切分。This paragraph also checks
        Latin rhythm beside 中文正文 and <span lang="ja">日本語の約物。</span>
      </p>
      <h3>三级标题 / Section</h3>
      <p>标题继续使用同一个结构字体，只改变重量和距离。</p>
      <h4>四级标题 / Subsection</h4>
      <p>正文保持稳定的行长，让页面在叙事和技术说明之间切换时仍然属于同一本书。</p>
      <h5>五级标题 / Note</h5>
      <h6>六级标题 / Metadata</h6>

      <h2>行内语义</h2>
      <p>
        这里同时展示 <strong>强强调</strong>、<em>语气强调</em>、<del>删除内容</del>、
        <mark>墨色标记</mark>、行内代码 <code>font-variant-numeric</code>，以及
        <ruby lang="ja">
          東京<rt>とうきょう</rt>
        </ruby>
        的注音。
      </p>
      <p>
        文字中的图片仍保持合法行内语义
        <MarkdownImage src="/icon.svg" alt="序" width={20} height={20} />
        ，不会在段落中生成 Figure。
      </p>
      <p>
        <MarkdownAnchor href="/open-source">站内链接保持当前页面</MarkdownAnchor>，
        <MarkdownAnchor href="https://github.com/kovsu/2ou.me">
          外部链接自动安全地打开新窗口
        </MarkdownAnchor>
        。
      </p>

      <h2>列表与任务</h2>
      <ul>
        <li>第一层使用安静的墨点。</li>
        <li>
          嵌套层级保留阅读缩进。
          <ul>
            <li>子项仍然沿用同一节奏。</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>先确定这一段在叙事中的作用。</li>
        <li>再选择对应的文章组件。</li>
        <li>最后检查移动端的阅读顺序。</li>
      </ol>
      <ul>
        <li>
          <input type="checkbox" checked disabled /> 已完成字体和文章宽度统一
        </li>
        <li>
          <input type="checkbox" disabled /> 继续校准真实文章内容
        </li>
      </ul>

      <h2>安静引用与场景分隔</h2>
      <blockquote>
        <p>原生 blockquote 是低声补充，不承担角色对白或大幅强调。</p>
      </blockquote>
      <hr />
      <p>三枚墨点表示时间或场景跳切，前后不需要再加装饰线框。</p>

      <h2>Markdown 图片</h2>
      <MarkdownImage
        src="/photos/tetrapod.jpg"
        alt="海边防波堤上的消波块"
        title="裸 Markdown 图片会进入真实 Figure，而不是额外的贴纸样式。"
        data-mdx-block-image=""
      />

      <h2>可横向阅读的表格</h2>
      <MarkdownTable>
        <thead>
          <tr>
            <th>组件</th>
            <th>叙事职责</th>
            <th>移动端策略</th>
            <th>主题策略</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Figure</td>
            <td>建立、推进或补充场景</td>
            <td>收回文章列宽</td>
            <td>照片保持原色</td>
          </tr>
          <tr>
            <td>Callout</td>
            <td>提示风险或操作重点</td>
            <td>保持单列阅读</td>
            <td>只使用当前墨色</td>
          </tr>
          <tr>
            <td>CodeTabs</td>
            <td>并列展示等价实现</td>
            <td>代码块内部滚动</td>
            <td>使用固定代码纸色</td>
          </tr>
        </tbody>
      </MarkdownTable>

      <p>
        脚注引用保留在正文行内
        <sup>
          <a href="#story-footnote" id="story-footnote-ref" data-footnote-ref="">
            1
          </a>
        </sup>
        ，详细说明在文章末尾集中出现。
      </p>

      <section className="footnotes" data-footnotes>
        <h2 id="footnote-label">注记</h2>
        <ol>
          <li id="story-footnote">
            <p>
              脚注字号更小，但仍使用可读的次级墨色。
              <a href="#story-footnote-ref" data-footnote-backref="" aria-label="返回脚注引用">
                ↩
              </a>
            </p>
          </li>
        </ol>
      </section>
    </>
  )
}

function EditorialScene() {
  return (
    <>
      <StoryIntro
        index="02"
        title="Editorial voice"
        lead="引用、旁白、提示和折叠补充分别对应不同的说话距离，不靠卡片边框区分。"
      />

      <h2>角色引用</h2>
      <Quote author="样例角色" role="旁白">
        <p>重要的不是把页面装饰成漫画，而是让每一段都知道自己为什么在这里。</p>
      </Quote>
      <Quote author="编辑部">
        <p>只有署名时，版式仍然保持完整。</p>
      </Quote>

      <h2>作者旁白</h2>
      <Aside>
        <p>这一句像作者从画格外探进来，不需要边框，也不需要图标。</p>
        <p>它靠右侧位置、留白和较轻的墨色改变说话距离。</p>
      </Aside>

      <h2>提示语气</h2>
      <Callout type="note">
        <p>Note 用来补充不会打断主线的背景信息。</p>
      </Callout>
      <Callout type="tip">
        <p>Tip 只保留马上能执行的建议。</p>
      </Callout>
      <Callout type="important" title="必须保持">
        <p>图片替代文本和键盘可达性不能被视觉风格覆盖。</p>
      </Callout>
      <Callout type="warning">
        <p>长代码和宽表格必须在自身容器里滚动。</p>
      </Callout>
      <Callout type="caution">
        <p>不要把每个段落都升级成强调组件。</p>
      </Callout>

      <h2>折叠补充</h2>
      <Details summary="查看组件选择原则">
        <p>能用普通段落讲清楚时就用普通段落，只有阅读顺序确实改变时才切换组件。</p>
      </Details>
    </>
  )
}

function NarrativeScene() {
  return (
    <>
      <StoryIntro
        index="03"
        title="Structured narrative"
        lead="步骤、时间线和对话把复杂信息拆成连续镜头，编号与角色名放在正文列的侧边。"
      />

      <h2>步骤</h2>
      <Steps>
        <Step title="确定场景职责">
          <p>先判断这一段是在建立、推进，还是补充场景。</p>
        </Step>
        <Step title="选择最小组件">
          <p>保留内容真正需要的结构，不为单次用法制造新的外壳。</p>
        </Step>
        <Step title="检查阅读顺序" />
      </Steps>

      <h2>时间线</h2>
      <Timeline>
        <TimelineItem date="07.16" dateTime="2026-07-16" title="建立纸墨语言">
          <p>先统一背景、墨色和内容宽度。</p>
        </TimelineItem>
        <TimelineItem date="07.23" dateTime="2026-07-23" title="引入场景组件">
          <p>让文章能自然承载引用、数据和媒体。</p>
        </TimelineItem>
        <TimelineItem date="08.03" dateTime="2026-08-03" title="建立组件展台">
          <p>把所有状态放进同一个可回归的阅读环境。</p>
        </TimelineItem>
      </Timeline>

      <h2>对话</h2>
      <Exchange>
        <ExchangeTurn speaker="作者">
          <p>这段真的需要一个新组件吗？</p>
        </ExchangeTurn>
        <ExchangeTurn speaker="编辑">
          <p>先看它是否改变了阅读角色、顺序或信息密度。</p>
          <p>如果没有，普通段落通常更好。</p>
        </ExchangeTurn>
        <ExchangeTurn speaker="作者">
          <p>那就让结构服务内容，而不是反过来。</p>
        </ExchangeTurn>
      </Exchange>
    </>
  )
}

function DataScene() {
  return (
    <>
      <StoryIntro
        index="04"
        title="Data"
        lead="数字不被包装成仪表盘，而像编辑页中的事实镜头，直接、克制、可比较。"
      />

      <h2>关键数字</h2>
      <Stats>
        <Stat value="680" unit="px" label="统一文章宽度" detail="首页与文章共用" featured />
        <Stat value="4" label="真实字重" detail="400 / 500 / 700 / 900" />
        <Stat value="2" label="阅读主题" />
      </Stats>

      <h2>示例比例</h2>
      <p>以下数值仅用于展示条形图的层级、最大值与高亮状态。</p>
      <BarChart
        max={100}
        unit="%"
        caption="文章页面中的视觉重量分配"
        items={[
          { label: '正文阅读', value: 82, highlight: true },
          { label: '代码与数据', value: 61 },
          { label: '装饰信息', value: 18 },
          { label: '空白节奏', value: 74 },
        ]}
      />
    </>
  )
}

function ReferencesScene() {
  return (
    <>
      <StoryIntro
        index="05"
        title="References"
        lead="参考资料像书末条目，不伪装成产品卡片，来源、标题和说明按阅读优先级排列。"
      />

      <h2>资料目录</h2>
      <ReferenceList>
        <GitHubCard repo="prettier/prettier" description="Prettier 的实现、发布记录与贡献入口。" />
        <LinkCard
          href="https://prettier.io/docs/"
          title="Prettier documentation"
          description="代码格式化的官方概念、选项与集成说明。"
        />
        <LinkCard
          href="https://github.com/kovsu/2ou.me"
          title="2ou.me source"
          description="当前网站的内容结构与文章组件实现。"
        />
      </ReferenceList>
    </>
  )
}

function CodeScene() {
  return (
    <>
      <StoryIntro
        index="06"
        title="Code"
        lead="代码使用独立的夜间纸张，但标题、切换和文件树仍服从文章的排版节奏。"
      />

      <h2>代码块</h2>
      <SpecimenLabel>with filename</SpecimenLabel>
      <Pre title="src/styles.css">
        <code>{FONT_CODE}</code>
      </Pre>
      <SpecimenLabel>native markdown pre</SpecimenLabel>
      <MarkdownPre>
        <code>{ROUTE_CODE}</code>
      </MarkdownPre>

      <h2>等价命令</h2>
      <CodeTabs labels={['pnpm', 'npm']}>
        <Pre>
          <code>pnpm add motion</code>
        </Pre>
        <Pre>
          <code>npm install motion</code>
        </Pre>
      </CodeTabs>

      <h2>文件树</h2>
      <FileTree
        value={[
          'src/',
          '  components/',
          '    mdx/',
          '      media.tsx',
          '      code.tsx',
          '  routes/',
          '    writing.$slug.tsx',
          'content/',
          '  writing/',
        ].join('\n')}
      />
    </>
  )
}

function MediaScene() {
  return (
    <>
      <StoryIntro
        index="07"
        title="Media"
        lead="图片组件按漫画镜头职责区分景别、连续动作和对照，不使用贴纸或粗糙边框。"
      />

      <h2>图片景别</h2>
      <SpecimenLabel>detail</SpecimenLabel>
      <Figure
        src="/photos/tetrapod.jpg"
        alt="海边防波堤上消波块的局部"
        caption="Detail 只让读者看一个具体证据。"
        size="detail"
        focus="52% 72%"
      />
      <SpecimenLabel>normal</SpecimenLabel>
      <Figure
        src="/photos/gyeongbokgung.jpg"
        alt="景福宫院落与屋檐"
        caption="Normal 是默认的叙事镜头。"
        size="normal"
      />
      <SpecimenLabel>wide</SpecimenLabel>
      <Figure
        src="/photos/cheonggyecheon.jpg"
        alt="清溪川步道与两侧城市建筑"
        caption="Wide 建立空间关系，但仍留在统一文章列内。"
        size="wide"
      />
      <SpecimenLabel>full</SpecimenLabel>
      <Figure
        src="/photos/tetrapod.jpg"
        alt="海岸线上连续排列的消波块"
        caption="Full 增加场景前后的停顿，不突破站点的统一宽度。"
        size="full"
        priority
      />

      <h2>连续镜头</h2>
      <Sequence caption="三格在桌面端形成不等宽节奏，在窄屏按阅读顺序重新排列。">
        <Figure src="/photos/gyeongbokgung.jpg" alt="景福宫屋檐远景" size="wide" />
        <Figure src="/photos/cheonggyecheon.jpg" alt="清溪川水道中景" size="wide" />
        <Figure src="/photos/tetrapod.jpg" alt="消波块近景" size="wide" />
      </Sequence>

      <h2>前后对照</h2>
      <Compare
        before="/photos/gyeongbokgung.jpg"
        after="/photos/cheonggyecheon.jpg"
        beforeLabel="封闭的宫殿院落"
        afterLabel="开放的城市水道"
        beforeAlt="雨中的宫殿院落与围墙"
        afterAlt="雨后的城市水道与步行空间"
        caption="拖动墨色标记，在同一画幅里比较两种城市空间。"
      />

      <h2>横向画廊</h2>
      <ImageGallery caption="画廊保留每张照片的独立替代文本，并在窄屏内部横向阅读。">
        <GalleryImage src="/photos/gyeongbokgung.jpg" alt="景福宫的传统屋顶" />
        <GalleryImage src="/photos/cheonggyecheon.jpg" alt="清溪川旁的现代城市" />
        <GalleryImage src="/photos/tetrapod.jpg" alt="海岸边的混凝土消波块" />
      </ImageGallery>

      <h2>视频</h2>
      <Video
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm"
        label="一段花朵随风摆动的视频样例"
        caption="远程样例只用于验证原生 controls、回退文本和文章内布局。"
        size="normal"
        autoPlay
      />
    </>
  )
}

function StressScene() {
  return (
    <>
      <StoryIntro
        index="08"
        title="Stress states"
        lead="用长文本、极端数值、四格媒体和空内容检查组件边界，避免正常样例掩盖真实文章里的断行与状态问题。"
      />

      <h2>长文本与折叠状态</h2>
      <Quote author="一个名字很长但仍然需要被完整读出的受访者" role="负责跨团队协调的编辑">
        <p>
          当一句引用同时包含中文、English terminology、数字 2026
          和无法提前预知的长度时，署名不能挤压正文，正文也不能突破文章列宽。
        </p>
      </Quote>
      <Callout type="warning" title="这是一条需要在手机上自然换行的长标题">
        <p>
          提示正文可以包含多个句子和行内代码 <code>overflow-wrap: anywhere</code>
          ，但不能制造页面级横向滚动。
        </p>
      </Callout>
      <Details summary="这个折叠标题故意写得更长，用来检查点击区域、加减号位置和多行基线">
        <p>展开内容仍然属于正文流，关闭后也不应该留下额外高度。</p>
      </Details>

      <h2>连续结构</h2>
      <Steps>
        <Step title="短标题">
          <p>普通内容。</p>
        </Step>
        <Step title="一个足够长、需要自然换行但不能撞上编号的步骤标题">
          <p>这个步骤同时验证标题、正文和连接轨道的对齐。</p>
        </Step>
        <Step title="第三步">
          <p>连续结构需要在内容长度不一时仍然保持节奏。</p>
        </Step>
        <Step title="第四步">
          <p>编号进入两位数以前也要保留足够空间。</p>
        </Step>
        <Step title="只有标题的最后一步" />
      </Steps>

      <Timeline>
        <TimelineItem date="12.31" dateTime="2025-12-31" title="跨年前的最后一次记录">
          <p>日期列保持稳定。</p>
        </TimelineItem>
        <TimelineItem date="01.01" dateTime="2026-01-01" title="新的一年从较长标题开始">
          <p>标题换行后，节点仍然对应第一行。</p>
        </TimelineItem>
        <TimelineItem date="NOW" title="没有正文的当前节点" />
      </Timeline>

      <Exchange>
        <ExchangeTurn speaker="负责提出一个很长问题的人">
          <p>角色名很长时，移动端是否仍然能一眼区分说话者和内容？</p>
        </ExchangeTurn>
        <ExchangeTurn speaker="答">
          <p>可以，角色列负责辨认，正文列负责阅读。</p>
          <p>第二段也不能破坏两列基线。</p>
        </ExchangeTurn>
      </Exchange>

      <h2>数据边界</h2>
      <Stats>
        <Stat value="0" label="最小值" />
        <Stat value="12.5" unit="%" label="带小数" />
        <Stat value="680" unit="px" label="常规单位" />
        <Stat value="9,999" label="较长数字" />
      </Stats>
      <BarChart
        max={100}
        unit="%"
        caption="零值、上限、超限与长标签"
        items={[
          { label: '零值', value: 0 },
          { label: '达到定义的最大值', value: 100, highlight: true },
          { label: '超过最大值但画面必须截断', value: 140 },
          { label: '负值在视觉上回到起点', value: -20 },
        ]}
      />

      <h2>长引用与代码标签</h2>
      <ReferenceList>
        <LinkCard
          href="https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap"
          title="A deliberately long reference title that must wrap without pushing the external-link indicator outside the article column"
          description="Long descriptions remain secondary, readable, and aligned with the bibliography number."
        />
      </ReferenceList>
      <CodeTabs labels={['pnpm', 'npm install with a deliberately long label', 'bun']}>
        <Pre>
          <code>pnpm add motion</code>
        </Pre>
        <Pre>
          <code>npm install motion</code>
        </Pre>
        <Pre>
          <code>bun add motion</code>
        </Pre>
      </CodeTabs>

      <h2>五张横向画廊</h2>
      <ImageGallery caption="超过四张时，桌面端改为可导航的横向镜头带，不会裁掉后续内容。">
        <GalleryImage src="/photos/gyeongbokgung.jpg" alt="五张画廊样例一，宫殿屋檐" />
        <GalleryImage src="/photos/cheonggyecheon.jpg" alt="五张画廊样例二，城市水道" />
        <GalleryImage src="/photos/tetrapod.jpg" alt="五张画廊样例三，海岸消波块" />
        <Fragment key="nested-pair">
          <GalleryImage src="/photos/gyeongbokgung.jpg" alt="五张画廊样例四，宫殿院落" />
          <GalleryImage src="/photos/cheonggyecheon.jpg" alt="五张画廊样例五，步行空间" />
        </Fragment>
      </ImageGallery>

      <h2>四格连续镜头</h2>
      <Sequence caption="四格模板在桌面端和窄屏下都保持明确的阅读顺序。">
        <Figure src="/photos/gyeongbokgung.jpg" alt="四格样例一，宫殿屋檐" size="wide" />
        <Figure src="/photos/cheonggyecheon.jpg" alt="四格样例二，城市水道" size="wide" />
        <Figure src="/photos/tetrapod.jpg" alt="四格样例三，海岸消波块" size="wide" />
        <Figure src="/photos/gyeongbokgung.jpg" alt="四格样例四，宫殿院落" size="wide" />
      </Sequence>
    </>
  )
}

const meta = {
  title: 'Article/Component library',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Production article components rendered inside the same 680px prose context as published writing.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Foundations: Story = {
  name: '01 Foundations',
  render: () => <FoundationsScene />,
  parameters: { article: { kind: 'note', scenes: false } },
}

export const EditorialVoice: Story = {
  name: '02 Editorial voice',
  render: () => <EditorialScene />,
  parameters: { article: { kind: 'note', scenes: true } },
}

export const StructuredNarrative: Story = {
  name: '03 Structured narrative',
  render: () => <NarrativeScene />,
  parameters: { article: { kind: 'note', scenes: true } },
}

export const Data: Story = {
  name: '04 Data',
  render: () => <DataScene />,
  parameters: { article: { kind: 'note', scenes: false } },
}

export const References: Story = {
  name: '05 References',
  render: () => <ReferencesScene />,
  parameters: { article: { kind: 'note', scenes: false } },
}

export const Code: Story = {
  name: '06 Code',
  render: () => <CodeScene />,
  parameters: { article: { kind: 'tech', scenes: false } },
}

export const Media: Story = {
  name: '07 Media',
  render: () => <MediaScene />,
  parameters: { article: { kind: 'note', scenes: true } },
}

export const AllComponents: Story = {
  name: '08 Stress states',
  parameters: { article: { kind: 'note', scenes: false } },
  render: () => <StressScene />,
}
