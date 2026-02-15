'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState, useRef } from 'react'
import Giscus from '@giscus/react'

/**
 * Giscus Comments Component
 *
 * GitHub Discussions-based commenting system with:
 * - Lazy loading via Intersection Observer
 * - Dark mode synchronization
 * - Graceful degradation when not configured
 * - Elegant loading states and transitions
 *
 * Setup Instructions:
 * 1. Enable GitHub Discussions on your repository
 * 2. Install Giscus app: https://github.com/apps/giscus
 * 3. Get configuration from https://giscus.app/
 * 4. Add to .env.local:
 *    NEXT_PUBLIC_GISCUS_REPO=username/repo
 *    NEXT_PUBLIC_GISCUS_REPO_ID=your-repo-id
 *    NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
 *    NEXT_PUBLIC_GISCUS_CATEGORY_ID=your-category-id
 */

interface CommentsProps {
  /**
   * Unique identifier for the discussion
   * Typically the post slug or URL path
   */
  identifier?: string;
}

export function Comments({ identifier }: CommentsProps) {
  const { theme, systemTheme } = useTheme()
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Giscus configuration from environment variables
  const giscusConfig = {
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO || '',
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID || '',
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || 'General',
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '',
  }

  const isConfigured = giscusConfig.repo && giscusConfig.repoId && giscusConfig.categoryId

  // Determine the current theme (including system theme)
  const currentTheme = theme === 'system' ? systemTheme : theme
  const giscusTheme = currentTheme === 'dark' ? 'dark' : 'light'

  // Handle component mount - standard hydration pattern for client components
  useEffect(() => {
    setMounted(true) // eslint-disable-line
  }, [])

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!mounted || !isConfigured || !containerRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '200px', // Load 200px before the comments section is visible
      }
    )

    observer.observe(containerRef.current)

    return () => observer.disconnect()
  }, [mounted, isConfigured])

  if (!mounted) {
    // Prevent hydration mismatch
    return (
      <div className="mt-16 border-t border-zinc-200 pt-12 dark:border-zinc-800">
        <div className="h-96" />
      </div>
    )
  }

  if (!isConfigured) {
    return (
      <div className="mt-16 border-t border-zinc-200 pt-12 dark:border-zinc-800">
        <div className="rounded-2xl border-2 border-dashed border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-12 text-center dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-8 w-8 text-zinc-400 dark:text-zinc-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-100">
            댓글 기능을 설정해주세요
          </h3>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            GitHub Discussions 기반 댓글 시스템(Giscus)을 설정하면 독자들과 대화를 나눌 수 있습니다.
          </p>
          <div className="mt-6">
            <a
              href="https://giscus.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              <span>Giscus 설정하기</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="mt-16 border-t border-zinc-200 pt-12 dark:border-zinc-800"
    >
      {/* Comments header with decorative elements */}
      <div className="mb-8">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-zinc-700" />
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20 dark:shadow-blue-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              댓글
            </h2>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-zinc-700" />
        </div>
        <p className="mt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
          GitHub 계정으로 로그인하여 댓글을 남겨보세요
        </p>
      </div>

      {/* Giscus component with lazy loading */}
      {isVisible ? (
        <div className="giscus-container">
          <Giscus
            id="comments"
            repo={giscusConfig.repo as `${string}/${string}`}
            repoId={giscusConfig.repoId}
            category={giscusConfig.category}
            categoryId={giscusConfig.categoryId}
            mapping="pathname"
            term={identifier}
            reactionsEnabled="1"
            emitMetadata="0"
            inputPosition="top"
            theme={giscusTheme}
            lang="ko"
            loading="lazy"
          />
        </div>
      ) : (
        // Loading skeleton
        <div className="space-y-6 animate-pulse">
          <div className="h-32 rounded-xl bg-zinc-100 dark:bg-zinc-900" />
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/4 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-16 rounded-lg bg-zinc-100 dark:bg-zinc-900" />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/4 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-16 rounded-lg bg-zinc-100 dark:bg-zinc-900" />
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .giscus-container :global(.giscus-frame) {
          width: 100%;
        }
      `}</style>
    </div>
  )
}
