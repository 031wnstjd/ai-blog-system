# AI 블로그 플랫폼 프로젝트

## 프로젝트 개요
Next.js 14 App Router를 사용한 현대적인 블로그 플랫폼

## 기술 스택
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Content**: Markdown (gray-matter, react-markdown)
- **Package Manager**: npm

## 디렉토리 구조
- `content/posts/`: 발행된 블로그 포스트 (.md)
- `content/drafts/`: 작성 중인 초안
- `src/app/`: Next.js App Router 페이지
- `src/components/`: 재사용 가능한 컴포넌트
- `src/lib/`: 유틸리티 함수 및 타입

## 블로그 포스트 형식
```markdown
---
title: "포스트 제목"
date: "2024-02-08"
author: "작성자"
tags: ["Next.js", "TypeScript", "AI"]
excerpt: "포스트 요약 (1-2문장)"
coverImage: "/images/blog/cover.jpg"
---

# 본문 내용...
```

## 코딩 컨벤션
- 컴포넌트: PascalCase, 함수형 컴포넌트 사용
- 파일명: kebab-case (예: blog-card.tsx)
- TypeScript: strict 모드, any 사용 지양
- Tailwind: 유틸리티 클래스 우선, 커스텀 CSS 최소화

## 개발 가이드라인
- 모든 컴포넌트는 TypeScript로 작성
- 서버 컴포넌트를 기본으로, 필요시 'use client' 지시어 사용
- SEO 최적화: 메타데이터 적절히 설정
- 반응형 디자인: mobile-first 접근
