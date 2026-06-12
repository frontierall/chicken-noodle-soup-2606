# 현풍닭칼국수 강남역삼점 웹사이트

현풍닭칼국수 강남역삼점의 매장 정보, 대표 메뉴, 예약 폼, 위치 정보를 제공하는 반응형 단일 페이지 웹사이트입니다.

현재 버전: `0.2.0` · 업데이트 날짜: `2026-06-12`

버전별 변경 사항은 [CHANGELOG.md](./CHANGELOG.md)에서 확인할 수 있습니다.

> [!WARNING]
> 예약 API는 `RESERVATION_WEBHOOK_URL`로 설정한 HTTPS 웹훅에 요청을 전달합니다. 웹훅을 설정하지 않으면 성공 처리하지 않고 전화 문의 안내를 표시합니다.

## 주요 기능

- 매장 브랜드와 대표 메뉴를 보여주는 히어로 영역
- 전화 연결 및 예약 영역 이동 CTA
- 매장 특징과 대표 메뉴 소개
- 날짜, 시간, 인원, 연락처를 입력하는 예약 폼
- Google 지도 임베드와 Kakao Map 길찾기 링크
- 모바일과 데스크톱 반응형 레이아웃
- 스크롤 진입 시 콘텐츠 표시 애니메이션
- 검색 및 공유를 위한 메타데이터와 Open Graph 설정
- 프로덕션 환경의 Vercel Analytics

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | Next.js 16 App Router |
| UI | React 19, TypeScript |
| 스타일 | Tailwind CSS 4, shadcn 스타일 컴포넌트 |
| UI 기반 | Base UI, class-variance-authority |
| 아이콘 | Lucide React |
| 분석 | Vercel Analytics |
| 패키지 관리 | pnpm |

## 화면 구성

페이지는 `app/page.tsx`에서 다음 순서로 조합됩니다.

| 순서 | 컴포넌트 | 역할 |
| --- | --- | --- |
| 1 | `Hero` | 매장 소개, 예약 이동, 전화 문의 |
| 2 | `WhyUs` | 육수, 면, 좌석 등 매장 강점 소개 |
| 3 | `MenuPreview` | 대표 메뉴와 가격 표시 |
| 4 | `Reservation` | 예약 정보 입력과 접수 완료 UI |
| 5 | `Location` | 주소, 영업시간, 전화, 지도 표시 |
| 6 | `Footer` | 브랜드 정보와 외부 채널 링크 |

## 프로젝트 구조

```text
.
├── app/
│   ├── api/reservations/   # 예약 검증 및 웹훅 전달 API
│   ├── globals.css          # Tailwind 설정, 디자인 토큰, 전역 스타일
│   ├── layout.tsx           # 폰트, 메타데이터, Analytics
│   ├── page.tsx             # 메인 페이지 조합
│   └── privacy/page.tsx     # 개인정보 처리방침
├── components/
│   ├── hero.tsx             # 히어로 영역
│   ├── why-us.tsx           # 매장 특징
│   ├── menu-preview.tsx     # 메뉴 목록
│   ├── reservation.tsx      # 예약 폼과 완료 화면
│   ├── location.tsx         # 지도와 매장 정보
│   ├── footer.tsx           # 푸터
│   ├── reveal.tsx           # 스크롤 표시 애니메이션
│   └── ui/                  # 입력, Select 등 공통 UI
├── lib/
│   ├── reservation.ts       # 예약 타입, 날짜 처리, 서버 검증
│   └── utils.ts             # Tailwind 클래스 병합 유틸리티
├── public/images/           # 메뉴와 히어로 이미지
├── .env.example             # 환경변수 예시
├── CHANGELOG.md             # 버전별·날짜별 변경 이력
├── eslint.config.mjs        # ESLint flat config
├── next.config.mjs          # Next.js 설정
├── components.json          # shadcn 설정
└── package.json
```

## 실행 방법

### 요구 사항

- Node.js 20 이상 권장
- pnpm

### 설치 및 개발 서버 실행

```bash
pnpm install
pnpm dev
```

온라인 예약 전달을 사용하려면 `.env.local`에 다음 값을 설정합니다.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
RESERVATION_WEBHOOK_URL=https://example.com/reservations
RESERVATION_WEBHOOK_SECRET=replace-with-a-long-random-secret
```

`NEXT_PUBLIC_SITE_URL`은 Open Graph URL 계산에 사용합니다. `RESERVATION_WEBHOOK_SECRET`은 선택 항목이며, 설정하면 웹훅 요청의 `Authorization: Bearer ...` 헤더로 전달됩니다.

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

### 빌드 및 실행

```bash
pnpm build
pnpm start
```

### 린트

```bash
pnpm lint
```

ESLint 9과 Next.js 권장 규칙이 `eslint.config.mjs`에 구성되어 있습니다.

## 데이터와 상태 흐름

예약 요청은 `POST /api/reservations`에서 검증한 후 설정된 HTTPS 웹훅으로 전달합니다. 이 저장소 자체에는 데이터베이스가 없습니다.

- 메뉴와 매장 정보는 각 컴포넌트에 상수로 작성되어 있습니다.
- 예약 입력값은 제출 전까지 `Reservation` 컴포넌트의 `useState`에 저장됩니다.
- 서버는 날짜, 시간, 인원, 이름, 전화번호, 동의 여부와 입력 길이를 다시 검증합니다.
- 허니팟, 최소 작성 시간, 동일 출처 검사와 IP별 요청 제한을 적용합니다.
- 웹훅 전달이 성공한 경우에만 접수 완료 화면으로 전환됩니다.
- 실제 저장, 관리자 알림과 문자 발송은 연결한 웹훅 시스템에서 구현해야 합니다.

## 디자인 시스템

색상, 반경, 폰트는 `app/globals.css`의 CSS 변수로 관리합니다.

- 배경: 크림 계열
- 주요 색상: 진한 적색
- 본문 색상: 차콜 계열
- 기본 글꼴: Noto Sans KR
- 보조 고정폭 글꼴: Geist Mono

공통 클래스 조합에는 `lib/utils.ts`의 `cn()`을 사용합니다. 이 함수는 `clsx`와 `tailwind-merge`를 결합합니다.

## 운영 전 필수 점검

### 실제 예약 기능

다음 흐름을 구현해야 실제 예약 서비스로 사용할 수 있습니다.

1. `RESERVATION_WEBHOOK_URL`을 실제 예약 처리 시스템에 연결합니다.
2. 웹훅 시스템에서 데이터베이스 저장과 중복 예약 검사를 구현합니다.
3. 시간대별 수용 가능 인원을 검사합니다.
4. 매장 관리자 알림과 고객 문자 발송을 구현합니다.
5. 웹훅 제공업체와 개인정보 처리 위탁 내용을 처리방침에 기재합니다.

예약 폼에는 개인정보 수집 및 이용 동의가 적용되어 있으며 `/privacy`에서 처리방침을 제공합니다. 실제 사업자와 위탁 업체 정보는 운영 환경에 맞게 보완해야 합니다.

### 사업장 정보 검증

현재 아래 값은 배포 전에 실제 매장 정보와 대조해야 합니다.

- 정확한 도로명 주소
- 전화번호 `02-6954-2118`
- 영업시간과 라스트오더
- 메뉴 구성과 가격
- Instagram 및 네이버 블로그의 실제 매장 URL
- Google 지도와 Kakao Map 검색 결과
- `GRAND OPEN` 문구의 유효성

### 날짜 처리

예약 최소 날짜와 서버 검증 기준 날짜는 `Asia/Seoul` 시간대로 계산합니다. 예약 가능 시간과 과거 날짜 여부도 서버에서 다시 확인합니다.

### 품질 검사

TypeScript 빌드 오류 무시 설정은 제거되어 있으며, ESLint flat config가 적용되어 있습니다. 자동화된 단위 테스트, 컴포넌트 테스트, E2E 테스트는 아직 없습니다.

### 이미지 최적화

`images.unoptimized: true`로 Next.js 이미지 최적화가 비활성화되어 있습니다. 메뉴 PNG 파일은 각각 약 1.4~1.7MB이므로 다음 개선이 필요합니다.

- WebP 또는 AVIF 변환
- 표시 크기에 맞춘 이미지 리사이징
- 데스크톱용 고해상도 히어로 이미지 제공
- 이미지 최적화 비활성화 설정 재검토

### 접근성

- `Reveal` 컴포넌트는 JavaScript 실행 전 콘텐츠를 투명하게 숨깁니다.
- `prefers-reduced-motion` 사용자 설정을 반영하지 않습니다.
- 예약 오류와 성공 상태를 보조 기술에 알리는 라이브 영역이 없습니다.
- 실제 배포 전 키보드 탐색과 화면 낭독기 테스트가 필요합니다.

## 개선 우선순위

1. 실제 예약 데이터베이스 저장과 관리자 알림 구현
2. 중복 예약과 시간대별 좌석 수 검사
3. 사업장 정보와 외부 링크 확정
4. 개인정보 처리방침의 사업자·책임자·위탁 업체 정보 확정
5. 이미지 용량과 해상도 최적화
6. Redis 등 공유 저장소 기반 분산 요청 제한 적용
7. 예약 취소·변경 기능 추가
8. 접근성과 자동화 테스트 보강

## 버전 및 문서 이력

| 버전 | 날짜 | 주요 내용 |
| --- | --- | --- |
| `0.2.0` | 2026-06-12 | 개인정보 동의·처리방침, 예약 API, 서버 검증, 스팸 방지, ESLint와 TypeScript 빌드 정상화 |
| `0.1.0` | 2026-06-12 | 초기 반응형 매장 소개 및 예약 폼 데모 |

세부 변경 내용과 운영 전 확인 사항은 [CHANGELOG.md](./CHANGELOG.md)를 기준으로 관리합니다.

## 배포

이 저장소는 v0 프로젝트와 연결되어 있으며, README에 기록된 기존 설정상 `main` 브랜치 병합 시 자동 배포되는 구조입니다.

[v0 프로젝트에서 계속 작업하기](https://v0.app/chat/projects/prj_irI6BP1AOLbZsTgYeTWXNPIIV2e7)

배포 전에 예약 기능과 사업장 정보를 반드시 운영 가능한 상태로 확정해야 합니다.
