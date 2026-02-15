"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageLightbox, type LightboxImage } from "./image-lightbox";

interface MarkdownImageProps {
  src: string;
  alt: string;
  title?: string;
}

export function MarkdownImage({ src, alt, title }: MarkdownImageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Create lightbox image data
  const lightboxImage: LightboxImage = {
    src,
    alt,
    caption: title || alt,
  };

  return (
    <>
      <button
        onClick={() => setLightboxOpen(true)}
        className="group relative my-6 block w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 transition-all hover:shadow-lg hover:shadow-black/10"
        aria-label={`View full size: ${alt}`}
      >
        {/* Image wrapper for aspect ratio */}
        <div className="relative">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={675}
            className={`h-auto w-full transition-all duration-500 group-hover:scale-[1.02] ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-700" />
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-xs text-white/80">Click to enlarge</p>
            </div>
          </div>

          {/* Expand icon */}
          <div className="absolute right-3 top-3 rounded-full bg-black/40 p-2.5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
              />
            </svg>
          </div>
        </div>

        {/* Caption */}
        {title && (
          <div className="px-4 py-3 text-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{title}</p>
          </div>
        )}
      </button>

      {/* Lightbox */}
      <ImageLightbox
        images={[lightboxImage]}
        initialIndex={0}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
