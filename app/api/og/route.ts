import { NextRequest, NextResponse } from 'next/server'

interface OGData {
  title?: string
  description?: string
  image?: string
  favicon?: string
}

function extractMeta(html: string, url: string): OGData {
  const get = (pattern: RegExp): string | undefined => {
    const match = html.match(pattern)
    return match?.[1]?.trim()
  }

  const ogTitle =
    get(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ??
    get(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i) ??
    get(/<title[^>]*>([^<]+)<\/title>/i)

  const ogDescription =
    get(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) ??
    get(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i) ??
    get(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ??
    get(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i)

  let ogImage =
    get(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
    get(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)

  // Resolve relative image URLs
  if (ogImage && !ogImage.startsWith('http')) {
    try {
      ogImage = new URL(ogImage, url).href
    } catch {
      ogImage = undefined
    }
  }

  let domain: string
  try {
    domain = new URL(url).hostname.replace(/^www\./, '')
  } catch {
    domain = url
  }

  const favicon = `https://www.google.com/s2/favicons?sz=32&domain=${domain}`

  return {
    title: ogTitle,
    description: ogDescription,
    image: ogImage,
    favicon,
  }
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url')

  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 })
  }

  try {
    new URL(url)
  } catch {
    return NextResponse.json({ error: 'Invalid url' }, { status: 400 })
  }

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; OGBot/1.0)',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(5000),
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch' }, { status: 502 })
    }

    const html = await res.text()
    const data = extractMeta(html, url)

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Fetch failed' }, { status: 502 })
  }
}
