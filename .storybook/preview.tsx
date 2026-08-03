import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/500.css'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import type { Preview, ReactRenderer } from '@storybook/react-vite'
import '../src/styles.css'
import './preview.css'

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
    (Story, context) => {
      const article = context.parameters.article as
        | { kind?: 'note' | 'tech'; scenes?: boolean }
        | undefined

      return (
        <main className="page storyPage" lang="zh-Hans">
          <div
            className="colWide"
            data-kind={article?.kind ?? 'note'}
            data-scenes={article?.scenes ? '' : undefined}
          >
            <article className="prose">
              <Story />
            </article>
          </div>
        </main>
      )
    },
  ],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        articleDesktop: {
          name: 'Article desktop',
          styles: { width: '1280px', height: '900px' },
          type: 'desktop',
        },
        articleMobile: {
          name: 'Article mobile',
          styles: { width: '375px', height: '812px' },
          type: 'mobile',
        },
      },
    },
  },
}

export default preview
