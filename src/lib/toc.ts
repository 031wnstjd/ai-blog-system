/**
 * Table of Contents extraction utility
 * Extracts headings from Markdown content and generates IDs
 */

export interface Heading {
  id: string;
  text: string;
  level: number;
}

/**
 * Extract headings from Markdown content
 * @param markdown - Raw Markdown content
 * @returns Array of heading objects with id, text, and level
 */
export function extractHeadings(markdown: string): Heading[] {
  // Match headings: one or more # followed by space and text
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: Heading[] = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();

    // Generate slug-style ID from heading text
    // Remove special characters, convert to lowercase, replace spaces with hyphens
    const id = text
      .toLowerCase()
      .replace(/[^\w\s가-힣-]/g, '') // Keep alphanumeric, spaces, Korean characters, and hyphens
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens

    headings.push({ id, text, level });
  }

  return headings;
}
