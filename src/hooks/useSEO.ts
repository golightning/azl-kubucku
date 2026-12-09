import { useEffect } from 'react'
import { SITE } from '../data/contact'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  noindex?: boolean
}

/**
 * Setzt <title>, <meta description>, <meta robots> und <link canonical>
 * dynamisch je Route – ohne externe Bibliothek.
 */
export default function useSEO({ title, description, canonical, noindex = false }: SEOProps) {
  useEffect(() => {
    // Title
    document.title = title

    // Description
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', description)

    // Canonical
    const canonicalUrl = canonical ?? `${SITE}${window.location.pathname}`
    const canonEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonEl) canonEl.setAttribute('href', canonicalUrl)

    // Robots
    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robotsEl) {
      robotsEl.setAttribute(
        'content',
        noindex
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      )
    }

    // OG title / description
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl)
  }, [title, description, canonical, noindex])
}
