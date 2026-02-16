import 'server-only'
import fs from 'fs'
import path from 'path'
import type {
  LandingPageData,
  MediaAsset,
  MetricItem,
  PortfolioCase,
} from 'lib/content-types'
import {
  DEFAULT_CONTACT_EMAIL,
  DEFAULT_CONTACT_PHONE,
  DEFAULT_INSTAGRAM_URL,
  DEFAULT_NAVER_BLOG_URL,
} from 'lib/site-config'

const CONTENT_ROOT = path.join(process.cwd(), 'app', 'content')
const LANDING_FILE_PATH = path.join(CONTENT_ROOT, 'landing', 'index.mdx')
const PORTFOLIO_DIR_PATH = path.join(CONTENT_ROOT, 'portfolio')
const METRICS_DIR_PATH = path.join(CONTENT_ROOT, 'metrics')

type FrontmatterRecord = Record<string, unknown>

const fallbackLandingPageData: LandingPageData = {
  siteTitle: 'HYUNTAE STUDIO',
  heroTitle: '자동차 블로그 협업 포트폴리오',
  heroSubtitle: '브랜드가 찾는 자동차 콘텐츠 파트너',
  introBody: [
    '자동차 카테고리에서 협찬 리뷰, 배너 집행, 제휴 캠페인을 운영하며 브랜드 메시지를 독자에게 자연스럽게 전달합니다.',
    '협업 목적에 맞는 콘텐츠 구조와 배너 배치를 제안하고, 조회와 유입 지표를 기반으로 성과를 정리해 제공합니다.',
  ],
  primaryCtaLabel: '블로그 방문',
  primaryCtaUrl: DEFAULT_NAVER_BLOG_URL,
  portfolioSectionTitle: '배너 사례',
  portfolioSectionDescription:
    '실제 클라이언트 협업 사례를 기반으로 배너 노출 위치와 성과 범위를 함께 제공합니다.',
  metricsSectionTitle: '성과 지표',
  contactSectionTitle: '연락하기',
  contactSectionDescription:
    '광고, 협찬, 배너 집행 관련 문의를 주시면 목적에 맞는 협업 방안을 빠르게 회신드립니다.',
  portfolioItems: [
    {
      id: 'fallback-case-1',
      slug: 'brand-banner-case-a',
      title: '브랜드 배너 집행 사례 A',
      clientName: 'A 모빌리티 브랜드',
      campaignType: '배너 광고',
      periodLabel: '2025 Q1',
      summary:
        '신차 관련 탐색 독자를 대상으로 콘텐츠 상단 배너를 집중 운영해 브랜드 인지와 유입을 확보했습니다.',
      bannerPlacement: '본문 상단 + 사이드 고정',
      impressionRange: '월간 노출 3만+',
      clickRange: '월간 클릭 유입 1.2천+',
      destinationUrl: DEFAULT_NAVER_BLOG_URL,
      isFeatured: true,
      displayOrder: 1,
      galleryImages: [],
    },
    {
      id: 'fallback-case-2',
      slug: 'detail-care-case-b',
      title: '정비/케어 협찬 콘텐츠 사례 B',
      clientName: 'B 오토케어',
      campaignType: '협찬 리뷰',
      periodLabel: '2025 Q2',
      summary:
        '소모품 교체와 유지관리 주제를 결합한 리뷰형 포스팅으로 검색 유입과 브랜드 신뢰를 동시 확보했습니다.',
      bannerPlacement: '본문 중단 인포블록 연계',
      impressionRange: '월간 노출 2.4만+',
      clickRange: '월간 클릭 유입 900+',
      destinationUrl: DEFAULT_NAVER_BLOG_URL,
      isFeatured: false,
      displayOrder: 2,
      galleryImages: [],
    },
    {
      id: 'fallback-case-3',
      slug: 'test-drive-case-c',
      title: '시승/브랜드 협업 사례 C',
      clientName: 'C 자동차 브랜드',
      campaignType: '제휴 캠페인',
      periodLabel: '2025 Q3',
      summary:
        '시승 경험 콘텐츠와 프로모션 배너를 함께 운영해 특정 이벤트 페이지로의 전환 흐름을 강화했습니다.',
      bannerPlacement: '히어로 하단 + 본문 말미 CTA',
      impressionRange: '월간 노출 3.8만+',
      clickRange: '월간 클릭 유입 1.6천+',
      destinationUrl: DEFAULT_NAVER_BLOG_URL,
      isFeatured: false,
      displayOrder: 3,
      galleryImages: [],
    },
  ],
  metrics: [
    {
      id: 'fallback-metric-1',
      label: '누적 협업 브랜드',
      value: '40',
      suffix: '+',
      description: '자동차·용품·정비 카테고리 기준',
      displayOrder: 1,
    },
    {
      id: 'fallback-metric-2',
      label: '월간 평균 노출',
      value: '3',
      suffix: '만+',
      description: '배너 집행/협찬 콘텐츠 기준',
      displayOrder: 2,
    },
    {
      id: 'fallback-metric-3',
      label: '월간 평균 유입',
      value: '1.2',
      suffix: '천+',
      description: '캠페인 랜딩 클릭 기준',
      displayOrder: 3,
    },
  ],
  contact: {
    email: DEFAULT_CONTACT_EMAIL,
    phone: DEFAULT_CONTACT_PHONE,
    instagramUrl: DEFAULT_INSTAGRAM_URL,
    naverBlogUrl: DEFAULT_NAVER_BLOG_URL,
  },
  seo: {
    title: '유현태 자동차 협업 포트폴리오',
    description:
      '자동차 블로그 협찬/배너 집행 사례와 조회·유입 성과를 확인하고 협업 문의를 진행하세요.',
  },
}

function cloneFallbackData(): LandingPageData {
  return {
    ...fallbackLandingPageData,
    introBody: [...fallbackLandingPageData.introBody],
    portfolioItems: fallbackLandingPageData.portfolioItems.map((item) => ({
      ...item,
      galleryImages: [...item.galleryImages],
      coverImage: item.coverImage ? { ...item.coverImage } : undefined,
    })),
    metrics: fallbackLandingPageData.metrics.map((item) => ({ ...item })),
    contact: { ...fallbackLandingPageData.contact },
    seo: { ...fallbackLandingPageData.seo },
  }
}

function readString(value: unknown, fallback = ''): string {
  if (typeof value === 'string' && value.trim()) {
    return value.trim()
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value)
  }

  return fallback
}

function readInteger(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.trunc(value)
  }

  if (typeof value === 'string' && value.trim()) {
    const parsed = Number.parseInt(value, 10)
    if (!Number.isNaN(parsed)) {
      return parsed
    }
  }

  return fallback
}

function readBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase()
    if (normalized === 'true') {
      return true
    }
    if (normalized === 'false') {
      return false
    }
  }

  return fallback
}

function parseScalar(raw: string): unknown {
  const unwrapped = raw.trim().replace(/^['"](.*)['"]$/, '$1')
  if (unwrapped.toLowerCase() === 'true') {
    return true
  }
  if (unwrapped.toLowerCase() === 'false') {
    return false
  }

  if (/^-?\d+$/.test(unwrapped)) {
    return Number.parseInt(unwrapped, 10)
  }

  return unwrapped
}

function parseFrontmatter(fileContent: string): {
  metadata: FrontmatterRecord
  content: string
} {
  const frontmatterRegex = /---\s*([\s\S]*?)\s*---/
  const match = frontmatterRegex.exec(fileContent)
  if (!match) {
    return { metadata: {}, content: fileContent.trim() }
  }

  const block = match[1]
  const content = fileContent.replace(frontmatterRegex, '').trim()
  const lines = block.trim().split('\n')
  const metadata: FrontmatterRecord = {}

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      continue
    }

    const separatorIndex = trimmed.indexOf(':')
    if (separatorIndex <= 0) {
      continue
    }

    const key = trimmed.slice(0, separatorIndex).trim()
    const rawValue = trimmed.slice(separatorIndex + 1).trim()
    metadata[key] = parseScalar(rawValue)
  }

  return { metadata, content }
}

function getMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return []
  }

  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file) === '.mdx')
    .sort()
}

function toAbsoluteUrl(url: string): string {
  if (!url) {
    return ''
  }

  if (url.startsWith('//')) {
    return `https:${url}`
  }

  return url
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`#>-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function markdownToParagraphs(markdown: string): string[] {
  if (!markdown.trim()) {
    return []
  }

  return markdown
    .split(/\n\s*\n/g)
    .map((block) => stripMarkdown(block))
    .filter((block) => block.length > 0)
}

function parseCoverImage(fields: FrontmatterRecord, fallbackAlt: string) {
  const coverImageUrl = readString(fields.coverImage, '')
  if (!coverImageUrl) {
    return undefined
  }

  return {
    url: toAbsoluteUrl(coverImageUrl),
    alt: readString(fields.coverImageAlt, fallbackAlt),
  } satisfies MediaAsset
}

function parseGalleryImages(fields: FrontmatterRecord): MediaAsset[] {
  const galleryRaw = readString(fields.galleryImages, '')
  if (!galleryRaw) {
    return []
  }

  return galleryRaw
    .split(',')
    .map((url) => url.trim())
    .filter((url) => url.length > 0)
    .map((url, index) => ({
      url: toAbsoluteUrl(url),
      alt: `포트폴리오 이미지 ${index + 1}`,
    }))
}

function parsePortfolioCase(filePath: string, index: number): PortfolioCase | null {
  const rawContent = fs.readFileSync(filePath, 'utf-8')
  const { metadata, content } = parseFrontmatter(rawContent)
  const title = readString(metadata.title, '')
  if (!title) {
    return null
  }

  const summary = markdownToParagraphs(content).join(' ')
  const fileName = path.basename(filePath, '.mdx')

  const destinationUrl = readString(metadata.destinationUrl, '')

  return {
    id: readString(metadata.id, fileName),
    slug: readString(metadata.slug, fileName),
    title,
    clientName: readString(metadata.clientName, '클라이언트'),
    campaignType: readString(metadata.campaignType, '배너 광고'),
    periodLabel: readString(metadata.periodLabel, '진행 기간 미정'),
    summary,
    bannerPlacement: readString(metadata.bannerPlacement, ''),
    impressionRange: readString(metadata.impressionRange, ''),
    clickRange: readString(metadata.clickRange, ''),
    destinationUrl: destinationUrl || undefined,
    isFeatured: readBoolean(metadata.isFeatured, false),
    displayOrder: readInteger(metadata.displayOrder, index + 1),
    coverImage: parseCoverImage(metadata, title),
    galleryImages: parseGalleryImages(metadata),
  }
}

function parseMetricItem(filePath: string, index: number): MetricItem | null {
  const rawContent = fs.readFileSync(filePath, 'utf-8')
  const { metadata, content } = parseFrontmatter(rawContent)
  const label = readString(metadata.label, '')
  const value = readString(metadata.value, '')

  if (!label || !value) {
    return null
  }

  const description = markdownToParagraphs(content).join(' ')

  return {
    id: readString(metadata.id, path.basename(filePath, '.mdx')),
    label,
    value,
    suffix: readString(metadata.suffix, ''),
    description,
    displayOrder: readInteger(metadata.displayOrder, index + 1),
  }
}

function readLandingFile() {
  if (!fs.existsSync(LANDING_FILE_PATH)) {
    return null
  }

  const rawContent = fs.readFileSync(LANDING_FILE_PATH, 'utf-8')
  return parseFrontmatter(rawContent)
}

export async function getLandingPageData(): Promise<LandingPageData> {
  const fallbackData = cloneFallbackData()
  const landingFile = readLandingFile()

  if (!landingFile) {
    return fallbackData
  }

  const landingMetadata = landingFile.metadata
  const introBody = markdownToParagraphs(landingFile.content)

  const portfolioItems = getMdxFiles(PORTFOLIO_DIR_PATH)
    .map((file, index) =>
      parsePortfolioCase(path.join(PORTFOLIO_DIR_PATH, file), index)
    )
    .filter((entry): entry is PortfolioCase => Boolean(entry))
    .sort((a, b) => a.displayOrder - b.displayOrder)

  const metrics = getMdxFiles(METRICS_DIR_PATH)
    .map((file, index) => parseMetricItem(path.join(METRICS_DIR_PATH, file), index))
    .filter((entry): entry is MetricItem => Boolean(entry))
    .sort((a, b) => a.displayOrder - b.displayOrder)

  const primaryCtaUrl = readString(
    landingMetadata.primaryCtaUrl,
    fallbackData.primaryCtaUrl
  )

  return {
    siteTitle: readString(landingMetadata.siteTitle, fallbackData.siteTitle),
    heroTitle: readString(landingMetadata.heroTitle, fallbackData.heroTitle),
    heroSubtitle: readString(
      landingMetadata.heroSubtitle,
      fallbackData.heroSubtitle
    ),
    introBody: introBody.length > 0 ? introBody : fallbackData.introBody,
    primaryCtaLabel: readString(
      landingMetadata.primaryCtaLabel,
      fallbackData.primaryCtaLabel
    ),
    primaryCtaUrl,
    portfolioSectionTitle: readString(
      landingMetadata.portfolioSectionTitle,
      fallbackData.portfolioSectionTitle
    ),
    portfolioSectionDescription: readString(
      landingMetadata.portfolioSectionDescription,
      fallbackData.portfolioSectionDescription
    ),
    metricsSectionTitle: readString(
      landingMetadata.metricsSectionTitle,
      fallbackData.metricsSectionTitle
    ),
    contactSectionTitle: readString(
      landingMetadata.contactSectionTitle,
      fallbackData.contactSectionTitle
    ),
    contactSectionDescription: readString(
      landingMetadata.contactSectionDescription,
      fallbackData.contactSectionDescription
    ),
    portfolioItems:
      portfolioItems.length > 0 ? portfolioItems : fallbackData.portfolioItems,
    metrics: metrics.length > 0 ? metrics : fallbackData.metrics,
    contact: {
      email: readString(landingMetadata.contactEmail, DEFAULT_CONTACT_EMAIL),
      phone: readString(landingMetadata.contactPhone, DEFAULT_CONTACT_PHONE),
      instagramUrl: readString(
        landingMetadata.instagramUrl,
        DEFAULT_INSTAGRAM_URL
      ),
      naverBlogUrl: readString(
        landingMetadata.naverBlogUrl,
        DEFAULT_NAVER_BLOG_URL
      ),
    },
    seo: {
      title: readString(landingMetadata.seoTitle, fallbackData.seo.title),
      description: readString(
        landingMetadata.seoDescription,
        fallbackData.seo.description
      ),
      ogImage: readString(landingMetadata.seoOgImage, ''),
    },
  }
}
