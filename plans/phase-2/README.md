# Phase 2: Engagement & Discovery

**Timeline**: Week 3-4
**Total Effort**: 4-6 days
**Focus**: 독자 참여 증대 및 콘텐츠 발견 강화

---

## Overview

Phase 1에서 구축한 핵심 경험을 바탕으로, 독자가 더 많은 콘텐츠를 발견하고 블로그와 상호작용할 수 있는 기능을 추가합니다.

---

## Plans

### Plan 2-A: Related Posts

**Objective**: 포스트 하단에 유사한 콘텐츠 추천

**Key Features**:
- Tag 기반 유사도 계산 (Jaccard index)
- 3개의 관련 포스트 표시
- Fallback to recent posts

**Assigned Agent**: `coding-agent`
**Effort**: 1 day

**Files to Create**:
- `src/lib/related-posts.ts` - 유사도 계산 로직
- `src/components/blog/related-posts.tsx` - UI 컴포넌트

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` - 관련 포스트 섹션 추가

---

### Plan 2-B: Post Series & Categories

**Objective**: 다중 파트 콘텐츠 및 카테고리 체계 구축

**Key Features**:
- Frontmatter에 `series`, `seriesOrder`, `category` 필드 추가
- `/blog/series/[name]` 및 `/blog/category/[name]` 라우트
- Series 내비게이션 (prev/next)

**Assigned Agent**: `coding-agent`
**Effort**: 1-2 days

**Files to Create**:
- `src/app/blog/series/[name]/page.tsx`
- `src/app/blog/category/[name]/page.tsx`
- `src/components/blog/series-nav.tsx`
- `src/components/blog/category-badge.tsx`

**Files to Modify**:
- `src/lib/blog.ts` - Series/Category 함수 추가
- `src/lib/types.ts` - 타입 확장

---

### Plan 2-C: Social Share Buttons

**Objective**: 소셜 미디어 공유 기능

**Key Features**:
- Web Share API + fallback
- Twitter, LinkedIn, Facebook 공유 URL
- Copy link to clipboard

**Assigned Agent**: `coding-agent`
**Effort**: 0.5 day

**Files to Create**:
- `src/components/blog/share-buttons.tsx`

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` - Share buttons 추가

---

### Plan 2-D: RSS Feed

**Objective**: RSS/Atom 피드 생성

**Key Features**:
- RSS 2.0 및 Atom 피드
- Full content 또는 excerpt 포함
- Auto-discovery link

**Assigned Agent**: `coding-agent`
**Effort**: 0.5 day

**Files to Create**:
- `src/app/feed.xml/route.ts`
- `src/app/atom.xml/route.ts`

**Files to Modify**:
- `src/app/layout.tsx` - Auto-discovery link 추가

---

### Plan 2-E: Reading Progress Indicator

**Objective**: 스크롤 진행도 표시

**Key Features**:
- 페이지 상단 프로그레스 바
- Passive scroll listener
- GPU-accelerated animation

**Assigned Agent**: `coding-agent`
**Effort**: 0.5 day

**Files to Create**:
- `src/components/blog/reading-progress.tsx`

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` - Progress bar 추가

---

### Plan 2-F: Comments System (Giscus)

**Objective**: GitHub Discussions 기반 댓글 시스템

**Key Features**:
- Giscus 통합
- Lazy loading
- Dark mode 동기화

**Assigned Agent**: `coding-agent`
**Effort**: 1 day

**Dependencies**: `@giscus/react`

**Files to Create**:
- `src/components/blog/comments.tsx`

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` - Comments 섹션 추가

**External Service**: GitHub repository with Discussions enabled

---

## Execution Order

1. **2-A (Related Posts)** - 독립적, 다른 기능과 무관
2. **2-B (Series & Categories)** - Frontmatter 확장, 다른 기능에 영향 없음
3. **2-C (Share Buttons)** - 간단, 빠른 구현
4. **2-D (RSS Feed)** - 독립적
5. **2-E (Reading Progress)** - 독립적, 시각적 효과
6. **2-F (Comments)** - 외부 서비스 의존, 마지막에 구현

---

## Prerequisites from Phase 1

- ✅ Dark Mode (Plan 1-A) - Comments theme sync
- ✅ Tag Filtering (Plan 1-D) - Related posts logic

---

## Success Criteria

- [ ] Related posts 추천이 관련성 있음 (수동 확인)
- [ ] Series navigation이 직관적으로 작동
- [ ] Share buttons이 모든 플랫폼에서 작동
- [ ] RSS feed가 유효하고 reader에서 정상 표시
- [ ] Reading progress가 스크롤과 동기화
- [ ] Comments가 로드되고 상호작용 가능

---

## Performance Budget

| Metric | Current (after Phase 1) | Target (after Phase 2) |
|--------|------------------------|------------------------|
| JS Bundle | ~120KB | < 135KB |
| Comments (lazy) | +0KB initial | +5KB on scroll |
| LCP | < 1.5s | < 1.8s |

---

## External Services Setup

### For Plan 2-F (Comments)

1. GitHub repository에서 Discussions 활성화
2. Giscus app 설치: https://giscus.app/
3. Repository 선택 및 설정
4. Giscus 설정 코드 복사
5. Plan 2-F 구현 시 설정 적용

---

## Detailed Plans

상세한 구현 가이드는 개별 Plan 문서가 필요할 때 작성됩니다.

현재는 개요만 제공하며, 구현 시작 전에 상세 Plan을 요청하세요:

```
"Phase 2의 Plan 2-A (Related Posts)에 대한 상세 구현 가이드를 작성해줘"
```

---

**Phase 2 시작 전 확인사항:**
- [ ] Phase 1의 모든 Plans 완료
- [ ] Lighthouse 점수 목표 달성 (SEO > 95, Performance > 90)
- [ ] 모든 Phase 1 기능이 안정적으로 작동

---

**Next**: [Phase 3: Advanced Features](../phase-3/README.md)
