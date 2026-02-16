import './global.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Agentation } from 'agentation'
import Footer from './components/footer'
import { SITE_URL } from 'lib/site-config'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '유현태 자동차 협업 포트폴리오',
    template: '%s | HYUNTAE STUDIO',
  },
  description:
    '자동차 블로그 협찬 및 배너 집행 사례를 소개하는 유현태 협업 포트폴리오 사이트입니다.',
  openGraph: {
    title: '유현태 자동차 협업 포트폴리오',
    description:
      '자동차 블로그 협찬 및 배너 집행 사례와 조회·유입 지표를 확인하세요.',
    url: SITE_URL,
    siteName: 'HYUNTAE STUDIO',
    locale: 'ko_KR',
    type: 'website',
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ko"
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistSans.className}`}
    >
      <body className="antialiased">
        <main className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <Navbar />
          {children}
          <Footer />
          <Analytics />
          <SpeedInsights />
          {process.env.NODE_ENV === 'development' ? <Agentation /> : null}
        </main>
      </body>
    </html>
  )
}
