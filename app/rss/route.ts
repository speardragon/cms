import { DEFAULT_NAVER_BLOG_URL } from 'lib/site-config'

export async function GET() {
  return new Response(null, {
    status: 308,
    headers: {
      Location: DEFAULT_NAVER_BLOG_URL,
    },
  })
}
