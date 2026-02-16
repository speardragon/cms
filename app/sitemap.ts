import { SITE_URL } from 'lib/site-config'

export const baseUrl = SITE_URL

export default async function sitemap() {
  const routes = [''].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return routes
}
