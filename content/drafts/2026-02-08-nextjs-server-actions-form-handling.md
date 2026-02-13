---
title: "Next.js 14 Server Actions로 폼 처리하기: 초보자 완벽 가이드"
date: "2026-02-08"
author: "AI Assistant"
tags: ["Next.js", "Server Actions", "TypeScript", "React", "Zod"]
excerpt: "Server Actions를 활용해 API 라우트 없이 폼을 처리하는 방법을 단계별로 배워봅니다. Zod 유효성 검사와 에러 핸들링까지 실전 예제로 알아봅시다."
coverImage: "/images/blog/nextjs-server-actions-form-handling.jpg"
---

# Next.js 14 Server Actions로 폼 처리하기

웹 개발에서 폼 처리는 가장 흔하면서도 까다로운 작업 중 하나입니다. 전통적으로 React에서 폼을 제출하려면 API 라우트를 만들고, fetch로 요청을 보내고, 상태를 관리하는 등 많은 보일러플레이트 코드가 필요했습니다.

Next.js 14의 **Server Actions**는 이 과정을 혁신적으로 단순화합니다. API 엔드포인트를 별도로 만들 필요 없이, 서버에서 실행되는 함수를 폼의 `action`에 직접 전달하면 끝입니다.

이 글에서는 Server Actions의 개념부터 실전 폼 구현까지, 초보자도 따라할 수 있도록 단계별로 설명하겠습니다.

## Server Actions란 무엇인가?

Server Actions는 React 컴포넌트에서 **서버 사이드 코드를 직접 호출**할 수 있게 해주는 기능입니다. 함수 상단에 `'use server'` 지시어를 추가하면, Next.js가 자동으로 해당 함수를 서버에서만 실행되는 POST 엔드포인트로 변환합니다.

```typescript
// 이 함수는 서버에서만 실행됩니다
'use server';

export async function createPost(formData: FormData) {
  const title = formData.get('title');
  if (typeof title !== 'string') return;
  // 데이터베이스 저장 등 서버 작업 수행
}
```

### 기존 방식 vs Server Actions

기존에는 폼을 처리하려면 이런 과정이 필요했습니다:

```typescript
// ❌ 기존 방식: API 라우트 + fetch + 상태 관리
// 1. app/api/posts/route.ts 생성
// 2. 클라이언트에서 fetch 호출
// 3. loading, error 상태 직접 관리
// 4. 응답 처리 코드 작성

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // 응답 처리...
  } catch (error) {
    // 에러 처리...
  } finally {
    setLoading(false);
  }
};
```

Server Actions를 사용하면 이렇게 간단해집니다:

```tsx
// ✅ Server Actions: 함수 하나로 끝
<form action={createPost}>
  <input name="title" />
  <button type="submit">저장</button>
</form>
```

API 라우트도, fetch도, 로딩 상태 관리도 필요 없습니다.

## 기본 폼 만들기: 연락처 폼 예제

실제로 동작하는 연락처 폼을 단계별로 만들어 보겠습니다.

### Step 1: Server Action 정의

먼저 서버 액션을 별도 파일로 분리합니다. 파일 상단에 `'use server'`를 선언하면 해당 파일의 모든 export 함수가 Server Action이 됩니다.

```typescript
// src/app/contact/actions.ts
'use server';

export async function submitContact(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // 타입 가드로 안전하게 처리
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string'
  ) {
    return { success: false, message: '잘못된 입력입니다.' };
  }

  // 여기서 이메일 발송, DB 저장 등 수행
  console.log('연락처 접수:', { name, email, message });

  return { success: true, message: '접수되었습니다.' };
}
```

### Step 2: 폼 컴포넌트 만들기

```tsx
// src/app/contact/page.tsx
import { submitContact } from './actions';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">문의하기</h1>
      <form action={submitContact} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            이름
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium">
            메시지
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          전송
        </button>
      </form>
    </div>
  );
}
```

이것만으로도 작동하는 폼이 완성됩니다. 하지만 실제 프로덕션에서는 유효성 검사와 에러 핸들링이 필수입니다.

## Zod를 활용한 서버 사이드 유효성 검사

클라이언트 유효성 검사는 UX를 향상시키지만, **보안을 보장하지 않습니다**. 악의적인 사용자는 브라우저 검증을 우회할 수 있으므로, 서버에서 반드시 다시 검증해야 합니다.

Zod는 TypeScript와 자연스럽게 통합되는 스키마 검증 라이브러리입니다.

### Step 1: Zod 스키마 정의

```typescript
// src/app/contact/schema.ts
import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, '이름은 2자 이상이어야 합니다')
    .max(50, '이름은 50자 이하여야 합니다'),
  email: z
    .string()
    .email('올바른 이메일 형식이 아닙니다'),
  message: z
    .string()
    .min(10, '메시지는 10자 이상이어야 합니다')
    .max(1000, '메시지는 1000자 이하여야 합니다'),
});

// TypeScript 타입 자동 추론
export type ContactFormData = z.infer<typeof contactSchema>;
```

### Step 2: Server Action에 검증 적용

이제 `useActionState` 훅과 함께 사용할 것이므로, 함수 시그니처를 변경합니다. `useActionState`는 첫 번째 인자로 **이전 상태(prevState)**를 전달하므로, `(prevState, formData)` 형태가 됩니다.

```typescript
// src/app/contact/actions.ts
'use server';

import { contactSchema } from './schema';

// 액션 결과 타입 정의
export type ContactState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function submitContact(
  prevState: ContactState,  // useActionState가 전달하는 이전 상태
  formData: FormData        // 폼 데이터
): Promise<ContactState> {
  // 1. 폼 데이터 추출
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  };

  // 2. Zod로 유효성 검사
  const result = contactSchema.safeParse(rawData);

  if (!result.success) {
    // 검증 실패: 필드별 에러 메시지 반환
    return {
      success: false,
      message: '입력값을 확인해주세요.',
      errors: result.error.flatten().fieldErrors,
    };
  }

  // 3. 검증 통과: 비즈니스 로직 실행
  try {
    // 이메일 발송, DB 저장 등
    console.log('검증된 데이터:', result.data);

    return {
      success: true,
      message: '문의가 성공적으로 접수되었습니다!',
    };
  } catch (error) {
    return {
      success: false,
      message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
    };
  }
}
```

핵심 포인트가 있습니다. `safeParse`를 사용하면 예외를 던지지 않고 결과 객체를 반환합니다. 에러를 throw하는 대신 **상태 객체로 반환**하는 것이 Server Actions의 권장 패턴입니다.

## useActionState로 에러 핸들링 완성하기

React 19에서 도입된 `useActionState` 훅을 사용하면 폼의 제출 상태, 에러, 성공 메시지를 깔끔하게 관리할 수 있습니다.

```tsx
// src/app/contact/contact-form.tsx
'use client';

import { useActionState } from 'react';
import { submitContact, type ContactState } from './actions';

const initialState: ContactState = {
  success: false,
  message: '',
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialState
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {/* 성공 메시지 */}
      {state.success && (
        <div role="status" className="rounded bg-green-50 p-4 text-green-800">
          {state.message}
        </div>
      )}

      {/* 전체 에러 메시지 */}
      {!state.success && state.message && (
        <div role="alert" className="rounded bg-red-50 p-4 text-red-800">
          {state.message}
        </div>
      )}

      {/* 이름 필드 */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          이름
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          disabled={isPending}
          aria-describedby={state.errors?.name ? 'name-error' : undefined}
          className="mt-1 w-full rounded border px-3 py-2 disabled:opacity-50"
        />
        {state.errors?.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      {/* 이메일 필드 */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          이메일
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          disabled={isPending}
          aria-describedby={state.errors?.email ? 'email-error' : undefined}
          className="mt-1 w-full rounded border px-3 py-2 disabled:opacity-50"
        />
        {state.errors?.email && (
          <p id="email-error" className="mt-1 text-sm text-red-600">
            {state.errors.email[0]}
          </p>
        )}
      </div>

      {/* 메시지 필드 */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium">
          메시지
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          minLength={10}
          disabled={isPending}
          aria-describedby={
            state.errors?.message ? 'message-error' : undefined
          }
          className="mt-1 w-full rounded border px-3 py-2 disabled:opacity-50"
        />
        {state.errors?.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {state.errors.message[0]}
          </p>
        )}
      </div>

      {/* 제출 버튼 */}
      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? '전송 중...' : '전송'}
      </button>
    </form>
  );
}
```

`useActionState`가 제공하는 세 가지 값을 활용합니다:

- **`state`**: 서버 액션이 반환한 결과 (에러, 성공 메시지 등)
- **`formAction`**: `<form action>`에 전달할 래핑된 액션 함수
- **`isPending`**: 폼이 제출 중인지 여부 (로딩 상태)

## Progressive Enhancement

Server Actions의 큰 장점 중 하나는 **Progressive Enhancement**입니다. JavaScript가 비활성화된 환경에서도 폼이 정상적으로 동작합니다.

이를 위해 두 가지 원칙을 따릅니다:

### 원칙 1: 서버 컴포넌트로 기본 폼 제공

JavaScript 없이도 동작하는 기본 폼을 서버 컴포넌트로 만듭니다:

```tsx
// src/app/contact/page.tsx
import ContactForm from './contact-form';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">문의하기</h1>
      <ContactForm />
    </div>
  );
}
```

### 원칙 2: HTML 기본 유효성 검사 활용

`required`, `type="email"`, `minLength` 같은 HTML 속성을 사용하면 JavaScript 없이도 기본적인 검증이 작동합니다:

```tsx
// HTML 기본 검증 + Server Action 검증 = 이중 보호
<input
  name="email"
  type="email"          // 브라우저 이메일 형식 검증
  required              // 필수 입력 검증
  minLength={5}         // 최소 길이 검증
/>
// → JS 비활성화 시: HTML 검증만 동작
// → JS 활성화 시: HTML 검증 + Zod 서버 검증 모두 동작
```

이 접근 방식의 핵심은 JavaScript가 로드되기 **전**에도 폼이 제출 가능하다는 것입니다. Next.js는 자동으로 hydration 전 제출된 폼을 큐에 넣고, JavaScript가 로드된 후 처리합니다.

## 보너스: 성공 후 캐시 갱신과 리다이렉트

실제 프로덕션에서는 폼 제출 후 **캐시를 무효화**하거나 **다른 페이지로 이동**해야 하는 경우가 많습니다. Next.js는 이를 위한 유틸리티를 제공합니다:

```typescript
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // ... 유효성 검사 및 데이터 저장 ...

  // 블로그 목록 페이지 캐시 갱신
  revalidatePath('/blog');

  // 새 포스트 페이지로 이동
  redirect(`/blog/${newSlug}`);
}
```

`revalidatePath`는 해당 경로의 캐시된 데이터를 무효화하고, `redirect`는 사용자를 다른 페이지로 이동시킵니다. 이 두 함수 모두 Server Action 내부에서만 사용할 수 있습니다.

## 마무리: 핵심 정리

Server Actions로 폼을 처리할 때 기억할 핵심 원칙들을 정리합니다:

1. **Server Action은 별도 파일로 분리**하세요. `'use server'` 파일에 관련 액션을 모아두면 재사용성이 높아집니다.
2. **서버에서 반드시 유효성 검사**를 수행하세요. Zod의 `safeParse`로 안전하게 검증합니다.
3. **에러는 throw 대신 반환**하세요. `useActionState`와 함께 사용하면 UX가 크게 향상됩니다.
4. **Progressive Enhancement를 고려**하세요. HTML 기본 속성과 Server Action의 조합으로 JS 없이도 동작하는 폼을 만듭니다.
5. **`useActionState`로 상태를 관리**하세요. 로딩, 에러, 성공 상태를 하나의 훅으로 깔끔하게 처리할 수 있습니다.
6. **성공 후 `revalidatePath`/`redirect`**를 활용하세요. 데이터 변경 후 캐시를 갱신하고 적절한 페이지로 이동합니다.

Server Actions는 Next.js에서 폼 처리의 복잡성을 크게 줄여줍니다. API 라우트 없이 타입 안전한 서버 통신을 구현할 수 있으니, 다음 프로젝트에서 꼭 활용해보세요.
