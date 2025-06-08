import everyNSeconds from '../everyNSeconds'

describe('everyNSeconds', () => {
  test('returns a function', () => {
    const delayFn = everyNSeconds(5)
    expect(typeof delayFn).toBe('function')
  })

  test('returns correct delay in milliseconds', () => {
    const delayFn = everyNSeconds(2)
    expect(delayFn()).toBe(2000)
  })

  test('returns 0 if called with 0', () => {
    const delayFn = everyNSeconds(0)
    expect(delayFn()).toBe(0)
  })

  test('works with decimal values', () => {
    const delayFn = everyNSeconds(1.5)
    expect(delayFn()).toBe(1500)
  })

  test('works with negative values (though likely unintended)', () => {
    const delayFn = everyNSeconds(-3)
    expect(delayFn()).toBe(-3000)
  })
})
