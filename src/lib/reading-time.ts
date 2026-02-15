/**
 * Reading time calculation utility
 * Supports Korean and English text with different WPM rates
 */

const WORDS_PER_MINUTE_ENGLISH = 250;
const WORDS_PER_MINUTE_KOREAN = 200;

/**
 * Detect if text contains Korean characters
 */
function isKorean(text: string): boolean {
  const koreanRegex = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/;
  return koreanRegex.test(text);
}

/**
 * Calculate estimated reading time in minutes
 * @param content - The markdown or plain text content
 * @returns Estimated reading time in minutes (minimum 1)
 */
export function calculateReadingTime(content: string): number {
  const trimmed = content.trim();
  if (!trimmed) return 0;

  const hasKorean = isKorean(trimmed);
  const wpm = hasKorean ? WORDS_PER_MINUTE_KOREAN : WORDS_PER_MINUTE_ENGLISH;

  // Split by whitespace to count words
  const words = trimmed.split(/\s+/).length;
  const minutes = Math.ceil(words / wpm);

  return minutes;
}
