# Phase 3: Advanced Features

**Timeline**: Week 5-8
**Total Effort**: 10-17 days
**Focus**: 고급 기능, AI 통합, 관리 도구

---

## Overview

Phase 3에서는 블로그를 차별화하는 프리미엄 기능과 콘텐츠 관리 도구를 추가합니다. 이 Phase의 기능들은 외부 서비스나 복잡한 로직을 포함하므로 선택적으로 구현 가능합니다.

---

## Plans

### Plan 3-A: View Count & Reactions

**Objective**: 조회수 추적 및 독자 반응 수집

**Key Features**:
- Upstash Redis 기반 조회수 카운터
- Reaction buttons (like, bookmark)
- Server Action으로 증가
- Post cards 및 detail에 표시

**Assigned Agent**: `coding-agent`
**Effort**: 1-2 days

**Dependencies**: `@upstash/redis`
**External Service**: Upstash Redis (serverless KV store)

**Files to Create**:
- `src/lib/views.ts`
- `src/lib/reactions.ts`
- `src/components/blog/view-counter.tsx`
- `src/components/blog/reaction-buttons.tsx`
- `src/app/api/views/[slug]/route.ts`

---

### Plan 3-B: Newsletter Subscription

**Objective**: 이메일 구독 기능

**Key Features**:
- Email collection form
- Buttondown/Resend/ConvertKit API 통합
- Server Action으로 제출
- Success/error state 처리

**Assigned Agent**: `coding-agent`
**Effort**: 1 day

**External Service**: Buttondown (recommended) or Resend

**Files to Create**:
- `src/components/newsletter-form.tsx`
- `src/app/api/subscribe/route.ts`

**Files to Modify**:
- `src/app/layout.tsx` or footer - Newsletter form 추가

---

### Plan 3-C: AI-Powered Content Summary

**Objective**: AI 기반 포스트 요약 생성

**Key Features**:
- Build-time에 OpenAI API로 요약 생성
- Frontmatter 또는 JSON에 캐싱
- Collapsible summary 섹션
- Fallback to excerpt

**Assigned Agent**: `coding-agent`
**Effort**: 1-2 days

**Dependencies**: `openai`
**External Service**: OpenAI API (GPT-4 or GPT-3.5)

**Files to Create**:
- `src/lib/ai-summary.ts`
- `src/components/blog/ai-summary.tsx`
- `scripts/generate-summaries.ts`

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` - AI summary 섹션 추가

---

### Plan 3-D: Admin Dashboard / Lightweight CMS

**Objective**: 웹 기반 콘텐츠 관리 인터페이스

**Key Features**:
- Protected `/admin` route
- Live Markdown editor with preview
- Draft management (create, edit, publish, delete)
- Image upload
- Simple auth (env var or GitHub OAuth)

**Assigned Agent**: `coding-agent`
**Effort**: 3-5 days (복잡도 높음)

**Dependencies**: `@monaco-editor/react` or `@codemirror/lang-markdown`

**Files to Create**:
- `src/app/admin/page.tsx`
- `src/app/admin/posts/page.tsx`
- `src/app/admin/posts/new/page.tsx`
- `src/app/admin/posts/[slug]/edit/page.tsx`
- `src/app/admin/layout.tsx`
- `src/lib/admin/auth.ts`
- `src/lib/admin/file-ops.ts`

**Security Note**: 초기에는 개발 환경 전용으로 구현 권장

---

### Plan 3-E: Image Gallery & Lightbox

**Objective**: 향상된 이미지 뷰잉 경험

**Key Features**:
- Custom Markdown image renderer
- Full-screen lightbox
- Next/Image optimization
- Zoom and pan
- Gallery grid component

**Assigned Agent**: `coding-agent`
**Effort**: 1 day

**Files to Create**:
- `src/components/blog/image-lightbox.tsx`
- `src/components/blog/image-gallery.tsx`

**Files to Modify**:
- `src/components/markdown-renderer.tsx` - Custom image renderer

---

### Plan 3-F: i18n (Internationalization)

**Objective**: 다국어 지원 (선택적)

**Key Features**:
- Next.js middleware 기반 locale 감지
- Locale별 content 디렉토리
- UI string translations (JSON)
- Language switcher

**Assigned Agent**: `coding-agent`
**Effort**: 3-4 days (복잡도 높음)

**Files to Create**:
- `src/middleware.ts`
- `src/lib/i18n/config.ts`
- `src/lib/i18n/dictionaries/ko.json`
- `src/lib/i18n/dictionaries/en.json`
- `src/components/language-switcher.tsx`

**Files to Modify**:
- Directory structure: `content/ko/posts/`, `content/en/posts/`
- App routes: `src/app/[locale]/...`

**Note**: 대규모 refactoring이 필요하므로 신중히 결정

---

## Execution Order

### Recommended

1. **3-E (Image Gallery)** - 독립적, 시각적 효과
2. **3-C (AI Summary)** - 선택적, API 키 필요
3. **3-A (View Count)** - 선택적, Upstash 계정 필요
4. **3-B (Newsletter)** - 선택적, 이메일 서비스 필요
5. **3-D (Admin CMS)** - 복잡, 충분한 시간 확보 필요
6. **3-F (i18n)** - 선택적, 마지막에 구현 (대규모 변경)

### Alternative (선택적 기능 제외)

Phase 3의 많은 기능이 외부 서비스에 의존하므로, 다음과 같이 선택적으로 구현 가능:

**Minimal Phase 3**:
- 3-E (Image Gallery) - 외부 의존성 없음
- 3-D (Admin CMS) - 로컬 파일 시스템만 사용

**With External Services**:
- 3-A, 3-B, 3-C - 외부 API/서비스 필요

---

## Prerequisites from Phase 2

- ✅ Phase 1 & 2 완료
- ✅ 안정적인 빌드 프로세스
- ✅ 성능 예산 준수

---

## External Services Setup

### For Plan 3-A (View Count & Reactions)

1. Upstash 계정 생성: https://upstash.com/
2. Redis database 생성
3. API keys 복사 (UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN)
4. `.env.local`에 추가

### For Plan 3-B (Newsletter)

**Option 1: Buttondown**
1. Buttondown 계정: https://buttondown.email/
2. API key 생성
3. `.env.local`에 추가

**Option 2: Resend**
1. Resend 계정: https://resend.com/
2. API key 생성
3. Audience/List 생성
4. `.env.local`에 추가

### For Plan 3-C (AI Summary)

1. OpenAI 계정: https://platform.openai.com/
2. API key 생성
3. `.env.local`에 추가
4. Credits/Billing 확인

---

## Success Criteria

- [ ] View count 정확하게 추적 (Upstash 대시보드 확인)
- [ ] Newsletter subscription 작동 (테스트 가입)
- [ ] AI summary 생성 성공 (품질 수동 확인)
- [ ] Admin dashboard에서 CRUD 가능
- [ ] Image lightbox 정상 작동
- [ ] i18n 언어 전환 작동 (구현 시)

---

## Performance Budget

| Metric | Current (after Phase 2) | Target (after Phase 3) |
|--------|------------------------|------------------------|
| JS Bundle (page) | ~135KB | < 150KB |
| Admin page | N/A | < 200KB (별도 번들) |
| Image Lightbox | +0KB initial | +10KB on click |
| LCP | < 1.8s | < 1.8s (유지) |

**Note**: Admin dashboard는 별도 route이므로 메인 블로그 성능에 영향 없음

---

## Cost Considerations

Phase 3의 외부 서비스들은 대부분 무료 tier를 제공:

| Service | Free Tier | Cost After |
|---------|-----------|------------|
| Upstash Redis | 10K requests/day | $0.2/100K requests |
| Buttondown | 100 subscribers | $9/month |
| Resend | 100 emails/day | $20/month (10K emails) |
| OpenAI | $5 free credit | Pay-as-you-go |

**Recommendation**: 무료 tier로 시작, 필요 시 유료 전환

---

## Security Considerations

### Plan 3-D (Admin Dashboard)

**중요**: Admin 기능은 보안에 민감합니다.

**Phase 3 구현 시 권장 접근**:
1. 개발 환경에서만 활성화 (`process.env.NODE_ENV === 'development'`)
2. 프로덕션 배포 시 `/admin` route 제외
3. 추후 필요 시 인증 추가 (GitHub OAuth, NextAuth.js)

**Alternative**: 로컬에서만 사용하고 프로덕션에는 배포하지 않음

---

## Rollback Strategy

Phase 3 기능들은 대부분 독립적이므로 롤백이 쉽습니다:

- 외부 서비스 연결 실패 시 graceful degradation
- Admin dashboard는 별도 route이므로 삭제만으로 롤백
- AI summary는 fallback to excerpt
- View count는 표시하지 않으면 됨

---

## Detailed Plans

상세한 구현 가이드는 개별 Plan 문서가 필요할 때 작성됩니다.

구현 시작 전에 상세 Plan을 요청하세요:

```
"Phase 3의 Plan 3-D (Admin Dashboard)에 대한 상세 구현 가이드를 작성해줘"
```

---

**Phase 3 시작 전 확인사항:**
- [ ] Phase 1 & 2 완료 및 안정화
- [ ] 외부 서비스 계정 준비 (필요 시)
- [ ] API keys 확보 (필요 시)
- [ ] 프로젝트 백업 (Admin CMS 구현 전)

---

**Final Step**: 모든 Phase 완료 후 성능 및 보안 최종 검토

---

**Note**: Phase 3는 선택적 기능이 많으므로, 프로젝트 요구사항에 맞게 취사선택하여 구현하세요.
