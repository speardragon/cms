import type { Metadata } from 'next'
import Image from 'next/image'
import {
  ArrowUpRightIcon,
  BarChartIcon,
  GaugeIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  UsersIcon,
} from 'app/components/icons'
import { getLandingPageData } from 'lib/content-service'
import { SITE_URL } from 'lib/site-config'

const metricIcons = [UsersIcon, BarChartIcon, GaugeIcon]

function toDialString(phone: string): string {
  return phone.replace(/[^\d+]/g, '')
}

function getMetricValue(value: string, suffix?: string): string {
  return suffix ? `${value}${suffix}` : value
}

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await getLandingPageData()
  const ogImage =
    landingPage.seo.ogImage ||
    `${SITE_URL}/og?title=${encodeURIComponent(landingPage.seo.title)}`

  return {
    title: landingPage.seo.title,
    description: landingPage.seo.description,
    openGraph: {
      title: landingPage.seo.title,
      description: landingPage.seo.description,
      url: SITE_URL,
      type: 'website',
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: landingPage.seo.title,
      description: landingPage.seo.description,
      images: [ogImage],
    },
  }
}

export default async function Page() {
  const landingPage = await getLandingPageData()

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 -top-20 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.22),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-64 h-80 bg-[radial-gradient(circle_at_right,_rgba(249,115,22,0.12),_transparent_60%)]" />

      <section
        id="intro"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-20 pt-16 md:px-8 md:pt-24"
      >
        <p className="inline-flex rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Automotive Collaboration Portfolio
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] md:text-6xl">
          {landingPage.heroTitle}
        </h1>
        <p className="mt-4 text-lg font-medium text-[var(--text-muted)]">
          {landingPage.heroSubtitle}
        </p>
        <div className="mt-8 grid max-w-4xl gap-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {landingPage.introBody.map((paragraph, index) => (
            <p key={`${index}-${paragraph.slice(0, 16)}`}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={landingPage.primaryCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {landingPage.primaryCtaLabel}
            <ArrowUpRightIcon size={16} />
          </a>
          <a
            href={`mailto:${landingPage.contact.email}`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            협업 문의
          </a>
        </div>
      </section>

      <section
        id="cases"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-20 md:px-8"
      >
        <div className="mb-8 flex flex-col gap-3">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            {landingPage.portfolioSectionTitle}
          </h2>
          <p className="max-w-3xl text-[var(--text-secondary)]">
            {landingPage.portfolioSectionDescription}
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {landingPage.portfolioItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white shadow-[0_14px_36px_rgba(15,23,42,0.06)] transition-shadow duration-200 hover:shadow-[0_20px_44px_rgba(15,23,42,0.1)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-soft)]">
                {item.coverImage ? (
                  <Image
                    src={item.coverImage.url}
                    alt={item.coverImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(130deg,_rgba(14,165,233,0.3),_rgba(249,115,22,0.2))]" />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[linear-gradient(to_top,_rgba(15,23,42,0.65),_rgba(15,23,42,0))] px-4 pb-4 pt-10 text-white">
                  <span className="text-xs font-medium tracking-wide opacity-95">
                    {item.clientName}
                  </span>
                  {item.isFeatured ? (
                    <span className="rounded-full bg-white/15 px-2 py-1 text-[11px] font-semibold">
                      Featured
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {item.campaignType} · {item.periodLabel}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
                <dl className="grid gap-2 text-sm">
                  <div className="flex items-center justify-between rounded-xl bg-[var(--surface-soft)] px-3 py-2">
                    <dt className="text-[var(--text-muted)]">배너 위치</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {item.bannerPlacement}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[var(--surface-soft)] px-3 py-2">
                    <dt className="text-[var(--text-muted)]">노출 범위</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {item.impressionRange}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[var(--surface-soft)] px-3 py-2">
                    <dt className="text-[var(--text-muted)]">유입 범위</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {item.clickRange}
                    </dd>
                  </div>
                </dl>
                {item.destinationUrl ? (
                  <a
                    href={item.destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-colors duration-200 hover:text-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    관련 링크 보기
                    <ArrowUpRightIcon size={15} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="metrics"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-20 md:px-8"
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            {landingPage.metricsSectionTitle}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {landingPage.metrics.map((metric, index) => {
            const Icon = metricIcons[index % metricIcons.length]
            return (
              <article
                key={metric.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5"
              >
                <div className="mb-4 inline-flex rounded-lg bg-[var(--surface-soft)] p-2 text-[var(--accent)]">
                  <Icon size={18} />
                </div>
                <p className="text-sm text-[var(--text-muted)]">{metric.label}</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {getMetricValue(metric.value, metric.suffix)}
                </p>
                {metric.description ? (
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {metric.description}
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-24 md:px-8"
      >
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] md:p-8">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            {landingPage.contactSectionTitle}
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
            {landingPage.contactSectionDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              href={`mailto:${landingPage.contact.email}`}
            >
              <MailIcon size={16} />
              {landingPage.contact.email}
            </a>
            <a
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              href={`tel:${toDialString(landingPage.contact.phone)}`}
            >
              <PhoneIcon size={16} />
              {landingPage.contact.phone}
            </a>
            <a
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              href={landingPage.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={16} />
              인스타그램
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
