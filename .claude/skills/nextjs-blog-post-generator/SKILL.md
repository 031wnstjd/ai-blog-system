---
name: nextjs-blog-post-generator
description: Generate a complete Next.js blog post with frontmatter, content, images, and proper formatting
disable-model-invocation: false
---

# Next.js 블로그 포스트 생성기

Next.js 블로그를 위한 고품질 포스트를 생성합니다.

## 실행 단계:

1. **주제 확인 및 리서치**
   - 주제가 주어지지 않았다면 트렌딩 기술 주제 제안
   - 웹 검색으로 최신 정보 수집

2. **커버 이미지 준비**
   - Unsplash API 또는 적절한 placeholder 이미지 URL 제공
   - public/images/blog/ 디렉토리에 저장할 이미지 경로 지정

3. **Frontmatter 생성**
```yaml
---
title: "매력적이고 SEO 친화적인 제목"
date: "YYYY-MM-DD"
author: "AI Assistant"
tags: ["Next.js", "TypeScript", "관련태그"]
excerpt: "흥미로운 1-2문장 요약 (150자 이내)"
coverImage: "/images/blog/slug-name.jpg"
---
```

4. **본문 작성 구조**
   - **도입부**: 문제 제기 또는 흥미로운 질문
   - **본론**: 3-5개 섹션
     * 각 섹션은 H2 헤딩으로 시작
     * 코드 예제 포함 (TypeScript, React)
     * 실용적인 팁과 Best Practices
   - **코드 블록**:
     * 언어 명시 (```typescript, ```jsx)
     * 주석으로 설명 추가
   - **결론**: 핵심 요약 및 다음 단계 제안

5. **파일 저장**
   - 파일명: content/drafts/YYYY-MM-DD-slug.md
   - slug는 제목의 URL 친화적 버전 (소문자, 하이픈)

6. **미리보기 제공**
   - 생성된 포스트의 구조 요약
   - 주요 섹션 및 코드 예제 개수
   - 예상 독서 시간

## 예제 포스트 구조:
```markdown
---
title: "Next.js 14 App Router 완벽 가이드"
date: "2024-02-08"
author: "AI Assistant"
tags: ["Next.js", "React", "Web Development"]
excerpt: "Next.js 14의 새로운 App Router를 활용하여 현대적인 웹 애플리케이션을 구축하는 방법을 배워봅니다."
coverImage: "/images/blog/nextjs-app-router.jpg"
---

# Next.js 14 App Router 완벽 가이드

React 서버 컴포넌트와 스트리밍을 활용한 차세대 웹 개발...

## Server Components vs Client Components

Next.js 14의 가장 큰 변화는...

```typescript
// app/page.tsx
export default function HomePage() {
  // 이것은 서버 컴포넌트입니다
  return <div>Hello World</div>;
}
```

## 동적 라우팅 구현하기

...
```
