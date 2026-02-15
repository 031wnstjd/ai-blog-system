import { jaccardSimilarity } from "../related-posts";

describe("jaccardSimilarity", () => {
  test("should return 1 for identical tag sets", () => {
    const tags1 = ["javascript", "react", "typescript"];
    const tags2 = ["javascript", "react", "typescript"];
    expect(jaccardSimilarity(tags1, tags2)).toBe(1);
  });

  test("should return 0 for completely different tag sets", () => {
    const tags1 = ["javascript", "react"];
    const tags2 = ["python", "django"];
    expect(jaccardSimilarity(tags1, tags2)).toBe(0);
  });

  test("should calculate correct similarity for partial overlap", () => {
    const tags1 = ["javascript", "react", "typescript"];
    const tags2 = ["javascript", "vue"];
    // Intersection: {javascript} = 1
    // Union: {javascript, react, typescript, vue} = 4
    // Similarity: 1/4 = 0.25
    expect(jaccardSimilarity(tags1, tags2)).toBe(0.25);
  });

  test("should be case-insensitive", () => {
    const tags1 = ["JavaScript", "React"];
    const tags2 = ["javascript", "react"];
    expect(jaccardSimilarity(tags1, tags2)).toBe(1);
  });

  test("should handle empty tag arrays", () => {
    const tags1: string[] = [];
    const tags2: string[] = [];
    expect(jaccardSimilarity(tags1, tags2)).toBe(0);
  });

  test("should handle one empty tag array", () => {
    const tags1 = ["javascript", "react"];
    const tags2: string[] = [];
    expect(jaccardSimilarity(tags1, tags2)).toBe(0);
  });

  test("should handle duplicate tags within a set", () => {
    const tags1 = ["javascript", "javascript", "react"];
    const tags2 = ["javascript", "vue"];
    // Sets automatically deduplicate: {javascript, react} and {javascript, vue}
    // Intersection: {javascript} = 1
    // Union: {javascript, react, vue} = 3
    // Similarity: 1/3 ≈ 0.333
    expect(jaccardSimilarity(tags1, tags2)).toBeCloseTo(0.333, 2);
  });

  test("should calculate similarity for subset relationship", () => {
    const tags1 = ["javascript", "react", "typescript", "nextjs"];
    const tags2 = ["javascript", "react"];
    // Intersection: {javascript, react} = 2
    // Union: {javascript, react, typescript, nextjs} = 4
    // Similarity: 2/4 = 0.5
    expect(jaccardSimilarity(tags1, tags2)).toBe(0.5);
  });

  test("should handle complex tag sets with multiple overlaps", () => {
    const tags1 = ["javascript", "react", "typescript", "nextjs", "tailwind"];
    const tags2 = ["javascript", "vue", "typescript", "css", "tailwind"];
    // Intersection: {javascript, typescript, tailwind} = 3
    // Union: {javascript, react, typescript, nextjs, tailwind, vue, css} = 7
    // Similarity: 3/7 ≈ 0.4286
    expect(jaccardSimilarity(tags1, tags2)).toBeCloseTo(0.4286, 3);
  });

  test("should normalize mixed case tags", () => {
    const tags1 = ["JavaScript", "React", "TypeScript"];
    const tags2 = ["JAVASCRIPT", "VUE", "typescript"];
    // Intersection: {javascript, typescript} = 2
    // Union: {javascript, react, typescript, vue} = 4
    // Similarity: 2/4 = 0.5
    expect(jaccardSimilarity(tags1, tags2)).toBe(0.5);
  });
});
