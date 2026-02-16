import { ImageResponse } from 'next/og'

export function GET(request: Request) {
  let url = new URL(request.url)
  let title =
    url.searchParams.get('title') || '유현태 자동차 협업 포트폴리오'

  return new ImageResponse(
    (
      <div tw="flex h-full w-full items-center justify-center bg-[#F5FBFF]">
        <div tw="flex h-[78%] w-[92%] flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-14">
          <p tw="text-[30px] font-semibold tracking-[0.35em] text-[#0EA5E9]">
            HYUNTAE STUDIO
          </p>
          <h2 tw="text-6xl font-bold leading-[1.15] tracking-tight text-[#0F172A]">
            {title}
          </h2>
          <p tw="text-3xl font-medium text-[#475569]">
            자동차 협업 콘텐츠 · 배너 집행 포트폴리오
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
