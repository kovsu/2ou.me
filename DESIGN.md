# SPEC-2OU Design System

2ou.me is a living engineering archive. It should feel quiet, precise, and
maintained over time, not like a portfolio template, SaaS dashboard, or
marketing page.

The first viewport must feel unmistakably Konv Suu. After the signature reveal,
the site settles into a quiet editorial rhythm that remains comfortable across
repeat visits.

## 1. References

References contribute principles, measured proportions, and interaction
techniques, never a complete visual skin. Every borrowed value is translated
into this site's own named tokens. If a borrowed idea conflicts with the
sections below, the sections below win.

- **Rauno Freiberg**: borrowed: a strong personal voice, restrained content
  structure, and typography that will not date. Applied to: the design system
  itself, the site-wide quietness, and a homepage that stays an identity
  statement instead of a project stack. Never copied: his typefaces,
  physics-driven interactions, or page structure.
- **Emil Kowalski**: borrowed: Writing and Projects as flat content lists
  where hierarchy comes from type, spacing, and hover alone. Applied to:
  Writing, Projects, and the article page. Never copied: his light theme or
  full information architecture.
- **Bruno Simon**: borrowed: building the whole personal site around one
  irreplaceable signature interaction. Applied to: the Troika sweep plus the
  shader as the single signature experience. Never copied: the 3D world, game
  mechanics, sound, or complex controls.
- **[xAI Grok 4.5 article](https://x.ai/news/grok-4-5)**: borrowed: reading geometry
  and vertical rhythm for the article page, plus the hidden-idle TOC that the
  right margin summons on hover. Never copied: brand chrome, font choices,
  product CTAs, or the 16px mobile inset. 2ou retains its ambient background,
  glass header, mono metadata, and mixed-language typography.

## 2. Visual theme

- Troika text is the only first-screen spectacle.
- The Writing timeline is the only persistent interactive motif.
- Every other hierarchy comes from type, spacing, and content.
- A viewport may contain at most one strong material effect. The quiet
  ambient stack (page glow, film grain, glass header) is global chrome,
  not a per-page choice.
- Decorative event feedback is transient. Growth, glow, and accent flashes
  must decay after the event. Navigation and location state may persist while
  it remains true, including the active route, an open disclosure, and the
  current article section.
- Interface data must explain what something is or what Konv Suu did there.

## 3. Color roles

| Token | Value | Role |
| --- | --- | --- |
| `background` | `oklch(0.16 0.004 250)` | Page canvas |
| `surface` | `oklch(0.20 0.005 250)` | Navigation and necessary controls |
| `muted` | `oklch(0.22 0.005 250)` | Active surface step |
| `foreground` | `oklch(0.92 0.004 250)` | Primary copy |
| `muted-foreground` | `oklch(0.62 0.006 250)` | Descriptions and metadata |
| `border` | `foreground 11%` | Functional dividers |
| `mark` | `foreground 16%` | Timeline marks, thematic breaks |
| `accent` | `oklch(0.73 0.08 240)` | Links, focus, feedback, wayfinding |

Accent stays below 10% of a viewport. Gradient text and ad-hoc decorative
glows are not part of the system. Colored status systems stay out of chrome,
lists, and telemetry; the one sanctioned use is article callouts, whose labels
and two-pixel status rails draw from a quiet status family in the same chroma
band as accent (`tip`
green 160, `important` violet 290, `warning` amber 85, `caution` red 25,
`note` = accent). Status color always ships with an icon and a text label,
never color alone, and is never reused for charts or UI state.

Wayfinding accent marks orientation structure so subpages keep a pulse at
rest: timeline year ticks, mobile year labels, and outbound title hovers.
Each mark is a few pixels of systematic color, never a label, a fill, or a
status; all of it counts inside the 10% budget.

Code-block traffic lights are the only decorative color exception: three
10px macOS window dots at 80% opacity. They are inert, hidden from assistive
technology, and never communicate status.

The current temperature is a floor, not a ceiling: warmth may still be added.
But every new accent use must belong to wayfinding, feedback, or links;
purely decorative accent never enters, regardless of remaining budget.

The sanctioned ambient materials are exactly four:

- The homepage shader, the only strong dynamic material.
- The page glow: one accent radial at no more than 12% strength, anchored
  above the top edge of every route, echoing the shader. At `md` and above,
  only mouse pointers on hover-capable devices without reduced motion may
  drive its horizontal drift. The media query is live: entering a smaller
  viewport, losing hover, or enabling reduced motion stops the listener,
  cancels animation, and resets the transform. Touch and pen input always
  keep it static. Its transform-only animation sleeps when settled and never
  flashes or pulses.
- Static viewport grain at no more than 2.5% opacity.
- The glass header capsule (see Header).

Nothing else introduces gradients, glows, glass, or noise.

## 4. Typography

- Hero signature: local Space Grotesk 500/600, used only inside Troika.
- Interface and reading: Mozilla Text 400/500.
- Chinese: PingFang SC first, Noto Sans SC fallback.
- Instrument text: JetBrains Mono 400/500, limited to dates, code, numbers, and
  metadata labels. Navigation and control labels never use mono.
- 600 weight is reserved for the Hero signature. Normal UI stops at 500.

| Role | Size / line-height | Weight |
| --- | --- | --- |
| Metadata | `11 / 16px` | 400 |
| Label | `12 / 18px` | 500 |
| Quiet navigation | `12 / 18px` | 400 |
| Control label | `13 / 18px` | 500 |
| Compact copy | `14 / 22px` | 400 |
| Body | `16 / 28px` | 400 |
| Lede | `18 / 30px` | 400 |
| Article subsection heading / list title | `20 / 28px` | 500 |
| Article section heading | `24 / 32px` | 500 |
| Mobile page title | `32 / 36px` | 500 |
| Mobile article title | `32 / 38px` | 400 |
| Desktop article title | `48 / 52px` | 400 |
| Desktop page title | `56 / 56px` | 500 |

English display text uses `-0.022em` tracking above 32px, `-0.018em` at 32px,
and `-0.012em` between 20px and 28px. Chinese copy never uses negative tracking
and keeps a 1.7 to 1.8 line-height. Mixed Chinese and Latin article titles use
normal tracking for the complete title. Headings use balanced wrapping; prose
uses pretty wrapping.

## 5. Components

### Header

- The header is one floating glass capsule that morphs between routes: home
  shows the avatar plus labeled Writing and Projects pills; subpages collapse
  to the avatar and two icon targets.
- The capsule aligns to the 896px content frame, not the 1200px shell.
- Expanded width is 100% of that frame; compact width is 150px. The capsule is
  the same DOM node across routes. Route-keyed replacement and FLIP layout
  inversion are prohibited because both can produce a visible size flash.
- Header width is one of two sanctioned dimension animations; the other is the
  absolute-positioned Writing tick width defined below. The Header uses one
  isolated width animation with `contain: layout paint` and spring values
  `stiffness: 430`, `damping: 38`, `mass: 0.75`. The visible width must move
  monotonically toward the destination without first growing or snapping.
- Labels enter and leave with opacity plus a 4px horizontal translation over
  160ms using `cubic-bezier(0.16, 1, 0.3, 1)`. Descendants never animate width,
  `auto`, padding, or flex basis.
- Reduced motion skips the morph and renders the destination state immediately.
- Every target is at least 40 by 40px.
- The capsule uses the glass-chip material: hairline border, translucent
  background with an 8px backdrop blur, one top-light gradient, and an inset
  top highlight. No drop shadows. This glass treatment belongs to the header
  capsule only.
- There is no theme switch, status indicator, or secondary menu.

### Home

- Preserve the original three-layer Troika sweep.
- Keep one short identity paragraph below the Hero.
- Social destinations are compact pill chips: icon plus name at 13px, a
  quiet foreground fill, and a 40px minimum target. They brighten on hover
  and never grow into marketing CTAs.
- The homepage presents identity only. Do not add recent posts, project
  showcases, availability, or current-status modules.

### Writing

- Posts are flat rows: date, title, description.
- Fewer than four posts do not render the timeline.
- Four or more posts use an adaptive-height timeline with at most 24 persistent
  ticks. Height follows
  `clamp(48px, (min(item-count, 25) - 1) * 16px, 384px)`.
- The intended maximum interval is 16px. Four posts produce a 48px rail, six
  posts produce an 80px rail, and twenty-five or more posts cap at 384px.
  Additional data increases density instead of making the timeline taller.
- Year boundaries are retained while the budget permits; longer multi-decade
  archives sample representative year boundaries evenly, including the first
  and last item.
- Year ticks are 20px wayfinding-accent marks; post ticks are 10px foreground
  marks.
- The desktop timeline occupies a 32px grid column with 24px between the rail
  and the article list. Its transparent pointer hit strip is also 32px wide and
  never overflows the grid column.
- Pointer interaction is scoped to the timeline rail. It preserves the original
  72px influence radius with at most 20px growth. The timeline never installs
  document-level or window-level pointer listeners, and hovering a post row does
  not alter a tick.
- The rail shows a pointer cursor. Its accent focus ring appears only for
  keyboard focus (`:focus-visible`), never on pointer clicks.
- Jumping through the timeline flashes the landing row title in accent and
  settles back to foreground within 800ms (`:target`, event
  feedback only).
- The timeline has no active, selected, or scroll-spy state; jumping to the
  post is the feedback. It never displays counts, percentages, or year labels
  as status.

### Projects

- Projects are single-column engineering records, not a card grid.
- The page header keeps title and introduction together. Below it, the Personal
  or Maintained role appears once as a 16/24px medium accent heading above a
  672px project list; records never repeat that classification.
- Project records adapt Emil Kowalski's compact two-line list structure: a
  16/24px full-foreground normal-weight name above a 16/24px 55%-foreground
  description, 12px block and inline padding, 6px radius, and 16px between
  records. The whole record is the outbound target. It has no logo, divider,
  or external-link arrow.
- Hover changes only the row material to a 4% foreground wash over 150ms;
  typography does not shift or recolor.
- GitHub stars, language, online status, and telemetry are excluded.

### Article

- The 720px reading column is centered in the viewport on desktop. The TOC
  occupies an independent right rail and must never push the article off
  center.
- The article header order is return link, date, title, then lede. Use 32px
  between return link and date, 16px between date and title, 24px between
  title and lede, and one 64px boundary between lede and article body.
- The lede is 18/30px with a 576px maximum measure. Body copy is 16/28px
  within the 720px reading measure. Article section headings are 24/32px with
  48px above and 24px below. Paragraphs are separated by 16px.
- Article subsection headings are 20/28px with 32px above and 16px below.
- Title and section headings use full foreground. Body copy uses foreground at
  92% strength. The lede and metadata use `muted-foreground`.
- Prose links use accent text with a 1px underline and 4px underline offset.
  On hover, the link keeps its accent identity while the underline reaches full
  strength and closes to a 2px offset over 150ms. External links reveal their
  OG preview after a 300ms intent delay. The bordered surface has a 6px radius
  and enters with opacity plus a 4px vertical settle over 140ms; focus uses the
  global accent focus ring and reduced motion collapses the entrance to 1ms.
- Lists keep the body measure, use 24px indentation and 8px between items, and
  color markers with `mark`. Ordered-list numbers use tabular figures.
- Blockquotes use 16/28px text at 80% ink, a two-pixel rail at 28% strength,
  and a flat 3% foreground wash with 16px by 20px padding. Rails are reserved
  for semantic quote boundaries, not generic section decoration. Quotes keep
  a 24px vertical margin with no radius, shadow, quote icon, or oversized mark.
  Attributed quotes close with a right-aligned mono footer.
- Inline code follows a Notion-like inline treatment: JetBrains Mono 400 at
  `0.85em`, warm coral text on an 8% foreground tint, 3px radius, and
  `0.15em 0.35em` padding. Code blocks use JetBrains Mono 13/22px, 24px
  padding, 6px radius, an inset one-pixel outline, and horizontal scrolling.
  A functional divider separates the 40px window header from the code body;
  three decorative traffic lights sit left and the copy control sits right.
  When a code fence supplies a filename, its 12px mono label sits at the
  header's geometric center, stays on one line, and truncates before reaching
  either control group.
  The control reveals on block hover or keyboard focus, uses the 6px surface
  radius, and stays visible on devices without hover.
- Figures stay within the 720px reading measure while the desktop TOC rail is
  present. They may break out to the 896px content measure below `xl`, where the
  TOC is inline, or on layouts that explicitly reserve the rail. Images keep
  their intrinsic aspect ratio, use a 6px radius and inset outline, and never
  receive a shadow. Captions use Mozilla Text 12/18px in `muted-foreground`
  with 12px top spacing.
- Tables speak the instrument voice: headers are JetBrains Mono 11/16
  uppercase in `muted-foreground` over a hairline; body cells are 14/22 at
  85% foreground with tabular figures and hairline row dividers. The first
  column sits flush with the reading edge; column gaps come from right
  padding only. Tables span the full reading measure, scroll horizontally
  below their minimum readable width, and are never wrapped in cards. Footnotes use 14/22px and remain
  inside the 720px reading measure.
- One TOC data source serves mobile and desktop presentations. On desktop the
  TOC lives outside the article grid entirely: a viewport-fixed band at the
  right edge, vertically centered, 72vh tall. The container never intercepts
  pointer events at idle.
- The band is a proportional map of the whole article: the first heading sits
  at the top, the article's end at the bottom, and each entry at its
  heading's fraction, so the gaps between entries mirror section length.
  Read sections are bright (90% foreground), unread sections sit at 35%;
  there is no accent state. Progress is anchored so that reaching the page
  bottom always completes the map.
- A 2px content track runs beside the labels, broken into one segment per
  section spanning that section's share of the band. Segments idle at 15%
  foreground; a continuous 60% fill inside them marks exact reading
  progress. The track never shows numbers.
- Under load the map degrades editorially: segments stay strictly
  proportional, but label positions relax to an 18px minimum spacing and
  never overlap. Past 24 entries, subsections fold out of the desktop rail;
  the mobile disclosure always keeps the full list. The rail never scrolls
  internally.
- At idle the rail is invisible: no ticks, no indicator, nothing. A hit strip
  along the viewport edge (about 64px wide) summons the map with a 150ms
  fade and 4px drift; leaving dismisses it. Focusing any TOC link summons it
  too, and a mouse click releases focus so the rail can retire.
- The revealed entries are right-aligned toward the edge: Mozilla Text
  11/16px weight 400, no visible "On this page" label, no square marker;
  nesting indents toward the edge. Being viewport-fixed, summoning never
  shifts layout. Devices without hover keep the map visible at all times.
  The navigation retains an accessible label even though the visible heading
  is omitted.
- Anchor navigation stays native so Lenis owns the scroll animation; the TOC
  never re-implements scrolling.
- On smaller screens the TOC stays out of the initial article flow. When the
  prose reaches 48px from the viewport top, a full-width 48px disclosure bar
  slides into that space and remains fixed there; returning to the article
  header hides the bar and closes its menu. The open list overlays the article
  below it, stays capped at 60dvh, and scrolls internally without handing
  movement to Lenis. The bar and menu use a solid page background with
  functional hairlines, never a floating card.
- TOC communicates the current section, never a numeric reading percentage.
  Articles include a clear return path to Writing. There is no decorative EOF,
  coordinate footer, or invented revision data.
- Article furniture splits into three families. Media (Figure, Video,
  galleries, file trees) uses the image material: 6px radius, one-pixel inset
  outline, 12/18 muted captions, no shadow. File trees use whitespace
  indentation and brighter directory names. Structure (Steps, Timeline,
  exchanges, callouts, quotes, disclosures) is bare typography with mono
  instruments for numbers, dates, and labels; Steps use decimal-leading-zero
  counters on a one-pixel sequence rail; callouts use a flat 3% foreground wash,
  a two-pixel status rail, and no radius or shadow; disclosures use the native
  details element with
  a control label. Interactive objects (link and repository rows) rise one
  depth step instead: surface fill, 6px radius, no border, hover to the
  active surface. The lift applies only to objects standing alone in the
  flow; interactive items repeated as a list (project records) use whitespace
  rhythm instead, because repetition supplies their identity.
- Data furniture (stat tiles, bar rows) wears mono tabular numbers. Stat rows
  center their wrapped group within the reading measure. Bars are one neutral
  series with at most one accent emphasis, directly labeled, and use the same
  4px radius at both ends. They have no grid, axes, or tooltips; beyond eight
  rows the data becomes a table.
- Code tabs follow the integrated documentation pattern used by VitePress:
  one 6px code surface, a 40px header joined directly to the code area, a
  functional divider, and a 2px accent underline for the active tab. Tabs are
  compact text controls, never separate pills; the copy action occupies the
  header's right edge, replaces the standalone traffic lights, and the active
  code figure contributes no second border or radius. Tab labels own naming,
  so nested code-fence filenames do not add a second header label. Groups are
  independent.
  If an article ever renders two or more, they upgrade to page-scoped sync.
- Content components never wear hairline frames or line boxes. Separation
  comes from spacing, mono labels, indents, and the depth ladder; hairlines
  are reserved for tables and the footnote boundary. The horizontal rule is
  not a line: it renders as one centered 20 by 2px rounded tick in `mark`,
  48px above and below. Code tabs use the integrated header treatment above,
  never the pill control language.
- Images render at their natural size, capped by the reading measure and
  centered; they are never upscaled to fill the column.

## 6. Motion

- Route content enters once per route with opacity from 0 to 1 and translation
  from 8px to 0 over 350ms using `cubic-bezier(0.16, 1, 0.3, 1)`.
- Troika owns the homepage reveal. Identity copy and social controls enter once
  as one support group, not as separate staggered sequences. Header morphing is
  navigation feedback and does not count as route-content entrance.
- Routine hover, focus, and press feedback completes within 160ms. Animate
  transform, opacity, filter, or explicit colors. The Writing ripple and
  landing flash follow their component-specific spring and 800ms rules. Never
  use `transition: all`.
- Do not animate width, height, padding, margin, or flex basis except for the
  isolated Header capsule and absolute-positioned Writing tick width. Neither
  exception may affect surrounding document flow. Motion must remain
  interruptible.
- Reduced motion shows final content immediately, renders the complete Troika
  title, pauses shader time, removes timeline ripple, and keeps navigation fully
  usable.

## 7. Layout

Named widths:

- `shell`: 1200px
- `content`: 896px
- `reading`: 720px
- `article-lede`: 576px

The 1200px shell is a structural frame for wide layouts, not a new default
content measure. Home, Writing, and Projects retain their own 896px or
narrower content limits. At `xl`, Article alone uses three regions inside the
shell: `minmax(0, 1fr) 720px minmax(0, 1fr)`. The reading column occupies the
center region; the side regions stay empty, keeping the column centered in
the viewport. The article TOC is viewport-fixed at the right edge and never
consumes grid space.

Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 72, 96px`.

- Mobile page padding: 24px.
- Desktop page padding: 48px.
- Page header to primary content: 48px.
- Content groups: 72px.
- Article body start: 64px after the lede.
- Article sections: 48px above the heading and 24px below it.
- Individual pages do not invent spacing values outside this scale.

## 8. Depth and geometry

The system has three depth levels: canvas, surface, active surface. Content is
flush by default. Dark drop shadows are not a depth mechanism.

- Pill radius belongs to navigation and compact controls only.
- Content surfaces use at most 6px radius.
- Images receive a one-pixel inset outline, not a shadow.
- Project records use spacing instead of cards or dividers.

## 9. Guardrails

Do:

- Make every item answer what it is or what was contributed.
- Use native links, buttons, and inputs.
- Give icon-only controls accessible names.
- Give landmark navigation an accessible name even when its visual heading is
  intentionally omitted.
- Respect reduced motion.
- Keep every route connected to its parent route.

Do not:

- Add decorative state, counters, telemetry, or live stats.
- Add generic equal-card grids.
- Add any gradient, glow, glass, or noise beyond the four sanctioned ambient
  materials.
- Add long entrance sequences outside Troika.
- Use mono for navigation or prose.
- Modify the Troika visual algorithm to fit ordinary page styling.
- Add a theme switch, marketing CTA, or decorative footer.

## 10. Responsive behavior

- Primary mobile acceptance width is 375px, with a 320px control check.
- Named breakpoints are `md: 768px` and `xl: 1280px`.
- Header must never create horizontal scrolling.
- Writing timeline is hidden below `md`.
- Project records stack naturally on mobile.
- Article uses the centered three-region layout at `xl`; below `xl`, the TOC
  becomes a scroll-triggered, full-width sticky disclosure bar and the article
  returns to one column.
- Article titles are 32/38px on mobile and 48/52px on desktop. Mobile keeps
  the site-wide 24px page padding.
- Hover styles only run on hover-capable devices.
- Reduced motion renders the complete Troika title without a sweep.

## 11. Agent prompt guide

- "Use background `oklch(0.16 0.004 250)`, content width 896px, and a desktop
  page title at 56/56px, weight 500, tracking -0.022em. Add no card or status
  information."
- "Create one Project record with a 16/24px normal name and 16/24px muted
  description inside a full-row outbound link. Use 12px padding, 6px radius,
  and a 4% foreground hover wash. Use no logo, divider, arrow, shadow, stars,
  or language metadata."
- "Create one Writing row with JetBrains Mono 11/16px date, Mozilla Text
  20/28px title, and 14/22px description. Use no surface container. For four or
  more rows, size the timeline from 48px to 384px in 16px intervals and cap it
  at 24 ticks. Use a 32px rail column, a 24px list gap, a 32px hit strip, 20px
  year ticks, 10px post ticks, the original 72px pointer radius, and at most
  20px growth. Keep pointer handling inside the rail."
- "Create the Header as one persistent capsule aligned to the 896px content
  frame. Animate only its isolated width between 100% and 150px with spring
  values 430/38/0.75 and `contain: layout paint`; animate labels only with
  opacity and 4px x movement over 160ms. Never use FLIP inversion or route-key
  the capsule."
- "Create an Article surface with a viewport-centered 720px reading column,
  Mozilla Text 48/52px weight 400 desktop title, 32/38px weight 400 mobile
  title, 18/30px lede capped at 576px, and 16/28px body. Place a quiet 12/18px
  TOC in the independent right rail at `xl`; use the same TOC data in a
  scroll-triggered, full-width sticky disclosure bar below `xl`. Keep it hidden
  until the prose reaches the top; its menu overlays the article instead of
  expanding the sticky region. The TOC must not shift the reading column and
  must not show numeric progress."
- "Every proposed animation must explain its navigation or hierarchy purpose,
  name its property, duration, easing, and reduced-motion result. Otherwise, do
  not implement it."
