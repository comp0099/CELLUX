import { writeFileSync } from 'fs'
import { join } from 'path'

const baseUrl = 'https://renttech.jp'

interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: 'daily' | 'weekly' | 'monthly'
  priority?: number
}

const staticPages: SitemapEntry[] = [
  { loc: '/', priority: 1.0, changefreq: 'daily' },
  { loc: '/products', priority: 0.9, changefreq: 'daily' },
  { loc: '/categories', priority: 0.8, changefreq: 'weekly' },
  { loc: '/how-it-works', priority: 0.7, changefreq: 'monthly' },
  { loc: '/pricing', priority: 0.7, changefreq: 'monthly' },
  { loc: '/corporate', priority: 0.6, changefreq: 'monthly' },
  { loc: '/faq', priority: 0.5, changefreq: 'monthly' },
  { loc: '/blog', priority: 0.6, changefreq: 'weekly' },
]

const generateSitemapXml = (entries: SitemapEntry[]): string => {
  const sitemapEntries = entries
    .map(
      (entry) => `
  <url>
    <loc>${baseUrl}${entry.loc}</loc>
    ${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}
    ${entry.changefreq ? `<changefreq>${entry.changefreq}</changefreq>` : ''}
    ${entry.priority ? `<priority>${entry.priority}</priority>` : ''}
  </url>`
    )
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>`
}

const sitemapXml = generateSitemapXml(staticPages)

writeFileSync(join(process.cwd(), 'public', 'sitemap.xml'), sitemapXml)

console.log('Sitemap generated successfully!')