import untilMaxAttempts from '../untilMaxAttempts'

describe('untilMaxAttempts', () => {
  test('returns false until max attempts reached', () => {
    const max = 3
    const fn = untilMaxAttempts(max)

    // The first (max - 1) calls should return false
    for (let i = 1; i < max; i++) {
      expect(fn()).toBe(false)
    }

    // The max-th call returns true
    expect(fn()).toBe(true)

    // Subsequent calls also return true
    expect(fn()).toBe(true)
    expect(fn()).toBe(true)
  })

  test('increments attempt count independently', () => {
    const fn1 = untilMaxAttempts(2)
    const fn2 = untilMaxAttempts(2)

    expect(fn1()).toBe(false)
    expect(fn1()).toBe(true)

    expect(fn2()).toBe(false)
    expect(fn2()).toBe(true)
  })

  test('ignores parameters passed to it', () => {
    const fn = untilMaxAttempts(2)

    expect(fn({}, new Error('error'))).toBe(false)
    expect(fn({ some: 'output' }, undefined)).toBe(true)
  })
})
