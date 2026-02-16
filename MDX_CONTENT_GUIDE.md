# MDX Content Guide

이 프로젝트는 랜딩 콘텐츠를 모두 로컬 MDX 파일에서 읽습니다.

## 파일 구조

- `app/content/landing/index.mdx`
  - 히어로, CTA, 연락처, SEO, 섹션 제목 등 사이트 공통 설정
- `app/content/portfolio/*.mdx`
  - 배너/협업 사례 카드 데이터
- `app/content/metrics/*.mdx`
  - 성과 지표 카드 데이터

## 1) 랜딩 메타 수정

`app/content/landing/index.mdx`의 frontmatter를 수정하면:

- 사이트 제목/서브타이틀
- 메인 CTA 버튼 링크
- 연락처(이메일/전화/인스타)
- SEO 제목/설명

이 바뀝니다.

frontmatter 아래 본문은 소개 문단(소개 섹션 텍스트)로 사용됩니다.

## 2) 사례 추가/수정

`app/content/portfolio/`에 `.mdx` 파일을 추가하면 카드가 자동 추가됩니다.

필수 필드 예시:

```mdx
---
slug: "brand-banner-case-a"
title: "브랜드 배너 집행 사례 A"
clientName: "A 모빌리티 브랜드"
campaignType: "배너 광고"
periodLabel: "2025 Q1"
bannerPlacement: "본문 상단 + 사이드 고정"
impressionRange: "월간 노출 3만+"
clickRange: "월간 클릭 유입 1.2천+"
isFeatured: true
displayOrder: 1
destinationUrl: "https://blog.naver.com/naxus777"
---
사례 설명 본문
```

## 3) 성과 지표 추가/수정

`app/content/metrics/`에 `.mdx` 파일을 추가하면 성과 카드가 자동 추가됩니다.

예시:

```mdx
---
label: "월간 평균 노출"
value: "3"
suffix: "만+"
displayOrder: 2
---
배너 집행 및 협찬 콘텐츠 기준의 월간 평균 노출 범위입니다.
```

## 참고

- `displayOrder` 숫자가 작을수록 앞에 노출됩니다.
- 파일 저장 후 `pnpm dev` 환경에서 즉시 반영됩니다.
