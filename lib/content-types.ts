export type MediaAsset = {
  url: string
  alt: string
  width?: number
  height?: number
}

export type PortfolioCase = {
  id: string
  slug: string
  title: string
  clientName: string
  campaignType: string
  periodLabel: string
  summary: string
  bannerPlacement: string
  impressionRange: string
  clickRange: string
  destinationUrl?: string
  isFeatured: boolean
  displayOrder: number
  coverImage?: MediaAsset
  galleryImages: MediaAsset[]
}

export type MetricItem = {
  id: string
  label: string
  value: string
  suffix?: string
  description?: string
  displayOrder: number
}

export type ContactInfo = {
  email: string
  phone: string
  instagramUrl: string
  naverBlogUrl: string
}

export type SeoFields = {
  title: string
  description: string
  ogImage?: string
}

export type LandingPageData = {
  siteTitle: string
  heroTitle: string
  heroSubtitle: string
  introBody: string[]
  primaryCtaLabel: string
  primaryCtaUrl: string
  portfolioSectionTitle: string
  portfolioSectionDescription: string
  metricsSectionTitle: string
  contactSectionTitle: string
  contactSectionDescription: string
  portfolioItems: PortfolioCase[]
  metrics: MetricItem[]
  contact: ContactInfo
  seo: SeoFields
}
