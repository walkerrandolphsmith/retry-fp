import untilHttpStatusOk from '../untilHttpStatusOk'

describe('untilHttpStatusOk', () => {
  test('returns true when no error and status is 200 (default check)', () => {
    const fn = untilHttpStatusOk()

    expect(fn({ status: 200 }, undefined)).toBe(true)
    expect(fn({ status: 404 }, undefined)).toBe(false)
    expect(fn({ status: 500 }, undefined)).toBe(false)
  })

  test('returns false if error is present regardless of status', () => {
    const fn = untilHttpStatusOk()

    expect(fn({ status: 200 }, new Error('fail'))).toBe(false)
    expect(fn({ status: 404 }, new Error('fail'))).toBe(false)
    expect(fn(undefined, new Error('fail'))).toBe(false)
  })

  test('returns false if workOutput is undefined or missing status', () => {
    const fn = untilHttpStatusOk()

    expect(fn(undefined, undefined)).toBe(false)
    expect(fn({}, undefined)).toBe(false)
  })

  test('uses custom statusCheckFn correctly', () => {
    const customFn = (workOutput?: { code?: string }) =>
      workOutput?.code === 'OK'

    const fn = untilHttpStatusOk(customFn)

    expect(fn({ code: 'OK' }, undefined)).toBe(true)
    expect(fn({ code: 'FAIL' }, undefined)).toBe(false)
    expect(fn(undefined, undefined)).toBe(false)
    expect(fn({ code: 'OK' }, new Error('fail'))).toBe(false)
  })
})
