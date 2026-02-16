import { redirect } from 'next/navigation'
import { DEFAULT_NAVER_BLOG_URL } from 'lib/site-config'

export default function BlogPostRedirectPage() {
  redirect(DEFAULT_NAVER_BLOG_URL)
}
