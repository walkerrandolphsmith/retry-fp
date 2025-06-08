import withExponentialDecay from '../withExponentialDecay'

describe('withExponentialDecay', () => {
  test('returns a function', () => {
    const decayFn = withExponentialDecay(100)
    expect(typeof decayFn).toBe('function')
  })

  test('returns exponentially increasing delays', () => {
    const decayFn = withExponentialDecay(100)
    expect(decayFn()).toBe(100)
    expect(decayFn()).toBe(200)
    expect(decayFn()).toBe(400)
    expect(decayFn()).toBe(800)
  })

  test('returns 0 if baseDelay is 0', () => {
    const decayFn = withExponentialDecay(0)
    expect(decayFn()).toBe(0)
    expect(decayFn()).toBe(0)
  })

  test('works with decimal base delay', () => {
    const decayFn = withExponentialDecay(1.5)
    expect(decayFn()).toBeCloseTo(1.5)
    expect(decayFn()).toBeCloseTo(3.0)
    expect(decayFn()).toBeCloseTo(6.0)
  })

  test('works with negative base delay (though likely unintended)', () => {
    const decayFn = withExponentialDecay(-100)
    expect(decayFn()).toBe(-100)
    expect(decayFn()).toBe(-200)
  })
})
