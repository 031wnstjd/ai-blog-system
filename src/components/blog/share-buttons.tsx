"use client";

import { useState } from "react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

/**
 * Social share buttons component with Web Share API support
 * Features:
 * - Native Web Share API (mobile-first)
 * - Fallback platform-specific share buttons
 * - Copy-to-clipboard functionality
 * - Refined editorial aesthetic with smooth animations
 * - Full dark mode support
 */
export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copySuccess, setCopySuccess] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [webShareSupported, setWebShareSupported] = useState(
    typeof navigator !== "undefined" && "share" in navigator
  );

  // Encode parameters for share URLs
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  // Platform share URLs
  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };

  // Handle native Web Share API
  const handleWebShare = async () => {
    if (!navigator.share) {
      setWebShareSupported(false);
      return;
    }

    if (isSharing) return;

    setIsSharing(true);
    try {
      await navigator.share({
        title,
        url,
      });
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Share failed:", error);
        setWebShareSupported(false);
      }
    } finally {
      setIsSharing(false);
    }
  };

  // Handle copy to clipboard
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // Platform share handler (opens in new window)
  const handlePlatformShare = (platform: keyof typeof shareUrls) => {
    window.open(
      shareUrls[platform],
      "share-dialog",
      "width=600,height=400,menubar=no,toolbar=no"
    );
  };

  return (
    <div className="share-buttons-container my-12 border-y border-zinc-200 py-8 dark:border-zinc-800">
      <div className="mx-auto max-w-2xl">
        <h3 className="mb-6 font-serif text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          이 글 공유하기
        </h3>

        <div className="flex flex-wrap gap-3">
          {/* Web Share API Button (Mobile) */}
          {webShareSupported && (
            <button
              onClick={handleWebShare}
              className="share-button group relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 px-6 py-3 font-medium text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
              aria-label="공유하기"
            >
              <span className="relative z-10 flex items-center gap-2">
                <ShareIcon />
                <span>공유하기</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </button>
          )}

          {/* Platform-specific buttons (fallback or desktop) */}
          {!webShareSupported && (
            <>
              <button
                onClick={() => handlePlatformShare("twitter")}
                className="share-button group relative overflow-hidden rounded-lg border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white hover:shadow-md active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-[#1DA1F2] dark:hover:bg-[#1DA1F2]"
                aria-label="트위터에 공유"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <TwitterIcon />
                  <span className="hidden sm:inline">Twitter</span>
                </span>
              </button>

              <button
                onClick={() => handlePlatformShare("linkedin")}
                className="share-button group relative overflow-hidden rounded-lg border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-md active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2]"
                aria-label="링크드인에 공유"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <LinkedInIcon />
                  <span className="hidden sm:inline">LinkedIn</span>
                </span>
              </button>

              <button
                onClick={() => handlePlatformShare("facebook")}
                className="share-button group relative overflow-hidden rounded-lg border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-md active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-[#1877F2] dark:hover:bg-[#1877F2]"
                aria-label="페이스북에 공유"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FacebookIcon />
                  <span className="hidden sm:inline">Facebook</span>
                </span>
              </button>
            </>
          )}

          {/* Copy Link Button */}
          <button
            onClick={handleCopyLink}
            className="share-button group relative overflow-hidden rounded-lg border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:scale-105 hover:border-zinc-400 hover:shadow-md active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600"
            aria-label="링크 복사"
          >
            <span className="relative z-10 flex items-center gap-2">
              {copySuccess ? <CheckIcon /> : <LinkIcon />}
              <span className="hidden sm:inline">
                {copySuccess ? "복사됨!" : "링크 복사"}
              </span>
            </span>
          </button>
        </div>

        {/* Success feedback for mobile */}
        {copySuccess && (
          <div className="mt-4 animate-fade-in text-sm text-green-600 dark:text-green-400">
            링크가 클립보드에 복사되었습니다.
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .share-button {
          position: relative;
          -webkit-tap-highlight-color: transparent;
        }

        .share-button::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(
            circle at center,
            rgba(255, 255, 255, 0.1) 0%,
            transparent 70%
          );
        }

        .share-button:active::before {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}

// SVG Icons with consistent 20x20 sizing

function ShareIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
      />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
