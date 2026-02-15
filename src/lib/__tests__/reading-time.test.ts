import { describe, test, expect } from 'vitest'
import { calculateReadingTime } from '../reading-time'

describe('calculateReadingTime', () => {
  test('returns 0 for empty content', () => {
    expect(calculateReadingTime('')).toBe(0)
    expect(calculateReadingTime('   ')).toBe(0)
  })

  test('calculates reading time for short English text', () => {
    // 10 words at 250 wpm = ceil(10/250) = 1 minute
    const text = 'one two three four five six seven eight nine ten'
    expect(calculateReadingTime(text)).toBe(1)
  })

  test('calculates reading time for longer English text', () => {
    // 500 words at 250 wpm = ceil(500/250) = 2 minutes
    const words = Array(500).fill('word').join(' ')
    expect(calculateReadingTime(words)).toBe(2)
  })

  test('calculates reading time for 251 words (rounds up)', () => {
    const words = Array(251).fill('word').join(' ')
    // ceil(251/250) = 2
    expect(calculateReadingTime(words)).toBe(2)
  })

  test('uses slower WPM for Korean text', () => {
    // 200 Korean words at 200 wpm = 1 minute
    const words = Array(200).fill('단어').join(' ')
    expect(calculateReadingTime(words)).toBe(1)
  })

  test('uses slower WPM for mixed Korean/English text', () => {
    // 201 words with Korean present → 200 wpm
    // ceil(201/200) = 2
    const words = '한글 ' + Array(200).fill('word').join(' ')
    expect(calculateReadingTime(words)).toBe(2)
  })

  test('returns 1 for single word', () => {
    expect(calculateReadingTime('hello')).toBe(1)
  })
})
