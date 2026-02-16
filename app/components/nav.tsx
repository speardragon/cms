import Link from 'next/link'
import { ArrowUpRightIcon } from 'app/components/icons'
import { getLandingPageData } from 'lib/content-service'

const navItems = [
  {
    href: '/#intro',
    label: '소개',
  },
  {
    href: '/#cases',
    label: '사례',
  },
  {
    href: '/#metrics',
    label: '성과',
  },
  {
    href: '/#contact',
    label: '연락',
  },
]

export async function Navbar() {
  const landingPage = await getLandingPageData()

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link
          href="/"
          className="text-base font-semibold tracking-[0.2em] text-[var(--text-primary)]"
        >
          {landingPage.siteTitle}
        </Link>
        <nav
          id="nav"
          className="flex items-center gap-1 text-sm font-medium text-[var(--text-muted)]"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 transition-colors duration-200 hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={landingPage.contact.naverBlogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            블로그 방문
            <ArrowUpRightIcon size={16} />
          </a>
        </nav>
      </div>
    </header>
  )
}
