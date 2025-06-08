import untilFirst from '../untilFirst'

describe('untilFirst', () => {
  test('returns true when any predicate returns true', () => {
    const alwaysFalse = () => false
    const trueOnFirstCall = jest
      .fn()
      .mockReturnValueOnce(true)
      .mockReturnValue(false)

    const untilFn = untilFirst(alwaysFalse, trueOnFirstCall)

    expect(untilFn()).toBe(true)
    expect(trueOnFirstCall).toHaveBeenCalled()
  })

  test('returns false when no predicates return true', () => {
    const alwaysFalse = () => false
    const untilFn = untilFirst(alwaysFalse, alwaysFalse)
    expect(untilFn()).toBe(false)
  })
})
