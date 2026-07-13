import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/*
 * tailwind-merge classifies unknown `text-*` classes as text-color, so a
 * custom size like `text-label-11` merged with `text-accent` would silently
 * drop the size. Registering the site's type-scale tokens as font-size
 * keeps size and color classes coexisting.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'label-11',
            'label-12',
            'control-13',
            'copy-13',
            'copy-14',
            'copy-16',
            'copy-18',
            'title-20',
            'title-24',
            'page-32',
            'article-32',
            'article-48',
            'display-56',
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
  const d = new Date(date)
  const month = d.toLocaleDateString('en-US', { month: 'short' })
  const day = d.getDate()
  const year = d.getFullYear()
  return `${month} ${day}, ${year}`
}
