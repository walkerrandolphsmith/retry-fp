import withJitter from '../withJitter'

describe('withJitter', () => {
  const originalMathRandom = Math.random

  afterEach(() => {
    Math.random = originalMathRandom // Restore after each test
  })

  test('returns a function', () => {
    const jitterFn = withJitter(1000)
    expect(typeof jitterFn).toBe('function')
  })

  test('produces a jitter value between 0 (inclusive) and maxJitter (exclusive)', () => {
    Math.random = jest.fn(() => 0.42)
    const jitterFn = withJitter(1000)
    expect(jitterFn()).toBe(Math.floor(0.42 * 1000))
  })

  test('returns 0 when maxJitter is 0', () => {
    const jitterFn = withJitter(0)
    expect(jitterFn()).toBe(0)
  })

  test('always returns 0 when Math.random returns 0', () => {
    Math.random = jest.fn(() => 0)
    const jitterFn = withJitter(1000)
    expect(jitterFn()).toBe(0)
  })

  test('always returns maxJitter - 1 when Math.random is just under 1', () => {
    Math.random = jest.fn(() => 0.9999)
    const jitterFn = withJitter(100)
    expect(jitterFn()).toBe(99)
  })
})
