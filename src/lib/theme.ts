export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = '2ou-theme'
export const THEME_COLOR_META_ID = 'theme-color-meta'

/**
 * sRGB serialization of the two --paper tokens, used only where a browser
 * boundary cannot take OKLCH — the <meta name="theme-color"> tag. Keep in sync
 * with styles.css.
 */
export const THEME_META_COLOR: Record<Theme, string> = {
  light: '#ffffff',
  dark: '#0a0a0a',
}

export function resolvedTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document.getElementById(THEME_COLOR_META_ID)?.setAttribute('content', THEME_META_COLOR[theme])
}

/**
 * Runs inline before the stylesheet paints. Reads the stored preference, falls
 * back to the system scheme, and stamps data-theme + color-scheme + the
 * theme-color meta so a dark first paint never flashes white.
 */
export const themeBootstrap = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;var t=d?'dark':'light';var e=document.documentElement;e.dataset.theme=t;e.style.colorScheme=t;var m=document.getElementById('${THEME_COLOR_META_ID}');if(m)m.setAttribute('content',d?'${THEME_META_COLOR.dark}':'${THEME_META_COLOR.light}')}catch(e){}})()`
