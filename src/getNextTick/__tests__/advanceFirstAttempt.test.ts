import advanceFirstAttempt from '../advanceFirstAttempt'

describe('advanceFirstAttempt', () => {
  test('returns 0 on the first call', () => {
    const mockTick = jest.fn(() => 1000)
    const getNextTick = advanceFirstAttempt(mockTick)

    const result = getNextTick()
    expect(result).toBe(0)
    expect(mockTick).not.toHaveBeenCalled()
  })

  test('calls getNextTick on subsequent calls', () => {
    const mockTick = jest.fn(() => 1000)
    const getNextTick = advanceFirstAttempt(mockTick)

    getNextTick() // first call, should return 0

    const result = getNextTick() // second call
    expect(result).toBe(1000)
    expect(mockTick).toHaveBeenCalledTimes(1)
  })

  test('calls getNextTick every time after the first', () => {
    const mockTick = jest.fn(() => 500)
    const getNextTick = advanceFirstAttempt(mockTick)

    getNextTick() // first call, 0
    getNextTick() // second call, mockTick
    getNextTick() // third call, mockTick

    expect(mockTick).toHaveBeenCalledTimes(2)
    expect(getNextTick()).toBe(500) // fourth call, mockTick again
    expect(mockTick).toHaveBeenCalledTimes(3)
  })
})
