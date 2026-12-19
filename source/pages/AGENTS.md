<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-02-17 | Updated: 2026-02-17 -->

# pages

## Purpose

Next.js Pages Router 페이지. 이력서는 PM용·개발자용 두 벌이며, 각 페이지는 `component/page/ResumePage.tsx`에 payload만 바꿔 넘긴다.

## Key Files

| File             | Description                                                                       |
| ---------------- | --------------------------------------------------------------------------------- |
| `index.tsx`      | 루트(`/`) — 기존 링크 유지를 위해 PM용 이력서를 그대로 렌더링                     |
| `resume_pm.tsx`  | `/resume_pm` — PM 관점 이력서 (`pmPayload`)                                       |
| `resume_dev.tsx` | `/resume_dev` — 개발자 관점 이력서 (`devPayload`)                                 |
| `_app.tsx`       | Next.js App 래퍼 — 전역 스타일 import                                             |
| `_document.tsx`  | HTML Document — Pretendard/Sora/JetBrains Mono 폰트 CDN, 다크모드 초기화 스크립트 |

## For AI Agents

### Working In This Directory

- 섹션 렌더링 순서는 각 payload의 `_global.sectionOrder`로 정한다
- 새 섹션 추가 시 `component/page/ResumePage.tsx`에 import + 매핑 추가
- 이력서 버전을 늘리려면 `payload/index.ts`에 payload를 만들고 페이지 파일을 하나 추가
- `_document.tsx`에서 외부 폰트 CDN 관리

## Dependencies

### Internal

- `component/*/` — 모든 섹션 컴포넌트
- `payload/index.ts` — 통합 Payload 객체
- `styles/globals.css` — 전역 스타일

<!-- MANUAL: -->
