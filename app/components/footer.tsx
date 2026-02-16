import {
  ArrowUpRightIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
} from 'app/components/icons'
import { getLandingPageData } from 'lib/content-service'

function toDialString(phone: string): string {
  return phone.replace(/[^\d+]/g, '')
}

export default async function Footer() {
  const landingPage = await getLandingPageData()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <ul className="flex flex-wrap items-center gap-3 text-sm text-[var(--text-muted)]">
          <li>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3 py-2 transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              href={`mailto:${landingPage.contact.email}`}
            >
              <MailIcon size={16} />
              이메일
            </a>
          </li>
          <li>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3 py-2 transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              href={`tel:${toDialString(landingPage.contact.phone)}`}
            >
              <PhoneIcon size={16} />
              전화
            </a>
          </li>
          <li>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3 py-2 transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              rel="noopener noreferrer"
              target="_blank"
              href={landingPage.contact.instagramUrl}
            >
              <InstagramIcon size={16} />
              인스타그램
            </a>
          </li>
        </ul>
        <div>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            rel="noopener noreferrer"
            target="_blank"
            href={landingPage.contact.naverBlogUrl}
          >
            블로그 이동
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pb-8 text-xs text-[var(--text-muted)] md:px-8">
        © {new Date().getFullYear()} {landingPage.siteTitle}. All rights
        reserved.
      </div>
    </footer>
  )
}
