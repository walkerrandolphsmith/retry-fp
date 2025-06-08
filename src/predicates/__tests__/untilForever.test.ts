import untilForever from '../untilForever'

describe('untilForever', () => {
  test('always returns false regardless of input', () => {
    const untilFn = untilForever()

    expect(untilFn()).toBe(false)
    expect(untilFn({ status: 200 })).toBe(false)
    expect(untilFn(undefined, new Error('fail'))).toBe(false)
    expect(untilFn({ some: 'data' }, undefined)).toBe(false)
  })
})
