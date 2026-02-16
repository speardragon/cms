import { redirect } from 'next/navigation'
import { DEFAULT_NAVER_BLOG_URL } from 'lib/site-config'

export default function BlogPage() {
  redirect(DEFAULT_NAVER_BLOG_URL)
}
